"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { useTexture } from "@react-three/drei";
import { CARD_W, CARD_H, TOP_Y } from "./decks/cardModel";

// Immagini reali della scatola (stesso dominio → CSP-safe): copertina sul
// pannello superiore, fondo con codice a barre sul lato corto verso la camera.
const FRONT_URL = "/cards/front-deck.png";
const UNDER_URL = "/cards/underDeck.png";
useTexture.preload(FRONT_URL);
useTexture.preload(UNDER_URL);

// Astuccio APERTO sul lato -Z (alto schermo), modellato sulle foto reali:
//  • PANNELLO superiore con la copertina, angoli SQUADRATI (niente raggi che
//    ritagliano l'immagine) e intaglio del pollice sul bordo dell'apertura;
//  • banda scoperta all'apertura: la cima del mazzo fa capolino da lì;
//  • lato -Z senza parete: quando la scatola scivola via verso l'osservatore
//    (+Z) il mazzo, fermo, ESCE dall'apertura senza compenetrare la geometria;
//  • parete +Z (verso la camera) con la stampa del fondo (codice a barre);
//  • COPERTURA ad arco ("lapide") ribaltata aperta dietro la scatola e due
//    LINGUETTE laterali (dust flap) separate dal corpo e aperte verso fuori.
// Geometria centrata sull'origine. Y=0 = piano del tavolo. Apertura verso -Z.

const MARGIN_X = 0.03;
const MARGIN_Z = 0.035;
// Impronta e quota del pannello: esportate — servono a Scatolina per limitare lo
// swipe alla scatola e per mappare il punto di presa sui quadranti (uv 0..1).
export const HALF_X = CARD_W / 2 + MARGIN_X;
export const HALF_Z = CARD_H / 2 + MARGIN_Z;
export const BOX_W = 2 * HALF_X;
export const BOX_D = 2 * HALF_Z;
const WALL_T = 0.013;
const PANEL_T = 0.009;
const BASE_T = 0.012;
// Il piano delle ombre deve stare sotto l'astuccio, non sulla faccia interna.
export const CASE_BOTTOM_Y = -BASE_T;
// Il pannello superiore corre appena sopra la cima del mazzo.
export const CASE_TOP_Y = TOP_Y + 0.014;

// Pannello superiore e apertura.
const OPENING_LEN = 0.1; // banda scoperta al lato -Z (apertura)
const COVER_LEN = BOX_D - OPENING_LEN; // profondità del pannello
const NOTCH_R = 0.085; // intaglio del pollice sul bordo dell'apertura

// Copertura ad arco pieno, incernierata sul fondo/retro e adagiata a terra.
const LID_W = BOX_W * 0.84;
const LID_STRAIGHT = 0.05;
const LID_TILT = 0.06; // rad sopra il piano (0 = adagiata a terra)
const LID_HINGE_Y = 0.004;

// Le pareti terminano al bordo del pannello. Il tratto all'apertura è una
// linguetta autonoma, incernierata sul solo bordo verticale (foto reali).
const FLAP_T = 0.003;
const TAB_H = 0.095;
const TAB_Z = -HALF_Z + OPENING_LEN;
const TAB_SPLAY = Math.PI / 7;

const ARC = 24;

// Cartoncino procedurale: fibra fine e irregolare, senza immagini esterne.
// La stessa mappa serve da micro-rilievo; mipmap per non scintillare sul mobile.
function makePaperGrain(pronounced = false): THREE.DataTexture {
  const size = 128;
  const data = new Uint8Array(size * size * 4);
  let seed = 73421;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let y = 0; y < size; y++) {
    let fiber = 0;
    for (let x = 0; x < size; x++) {
      fiber = fiber * 0.65 + (random() - 0.5) * 0.35;
      const value = THREE.MathUtils.clamp(
        Math.round(
          pronounced
            ? 222 + fiber * 85 + (random() - 0.5) * 36
            : 243 + fiber * 18 + (random() - 0.5) * 10,
        ),
        0,
        255,
      );
      const i = (y * size + x) * 4;
      data.set([value, value, value, 255], i);
    }
  }
  const texture = new THREE.DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.setScalar(pronounced ? 1 : 2);
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return texture;
}

// Materiali distinti sulle due facce e sul bordo di taglio. Estrusione sottile,
// non due superfici sovrapposte: nessuno z-fighting durante l'orbita.
function setPaperGroups(geo: THREE.BufferGeometry) {
  const normal = geo.getAttribute("normal");
  geo.clearGroups();
  let start = 0;
  let previous = -1;
  for (let i = 0; i < normal.count; i += 3) {
    const z = normal.getZ(i);
    const material = z > 0.9 ? 0 : z < -0.9 ? 1 : 2;
    if (material !== previous) {
      if (i > start) geo.addGroup(start, i - start, previous);
      start = i;
      previous = material;
    }
  }
  geo.addGroup(start, normal.count - start, previous);
  return geo;
}

// Pannello superiore: rettangolo ad angoli SQUADRATI con, sul bordo
// dell'apertura (y=COVER_LEN), l'intaglio semicircolare del pollice.
// Shape in XY (x = larghezza, y = profondità), estrusa e poi adagiata.
function makeTopPanelGeometry(): THREE.BufferGeometry {
  const hw = BOX_W / 2;
  const L = COVER_LEN;
  const s = new THREE.Shape();
  s.moveTo(-hw, L); // bordo apertura, sinistra
  s.lineTo(-hw, 0);
  s.lineTo(hw, 0); // lato chiuso, spigoli vivi: copertina integra
  s.lineTo(hw, L); // bordo apertura, destra
  s.lineTo(NOTCH_R, L);
  for (let i = 1; i <= ARC; i++) {
    const a = (Math.PI * i) / ARC; // intaglio: rientra dal bordo apertura
    s.lineTo(Math.cos(a) * NOTCH_R, L - Math.sin(a) * NOTCH_R);
  }
  s.lineTo(-hw, L);
  const geo = new THREE.ExtrudeGeometry(s, {
    depth: PANEL_T,
    bevelEnabled: false,
  });
  geo.computeVertexNormals();
  // UV normalizzate sul pannello (x∈[-hw,hw], y∈[0,L]) così l'immagine del
  // fronte scatola ci si adagia intera. L'unico ritaglio è il notch (buco nella
  // geometria → l'immagine si interrompe esattamente lì, come sul cartone vero).
  // v segue y: lato chiuso (y=0) → basso immagine, apertura (y=L) → alto.
  const pos = geo.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = (pos.getX(i) + hw) / BOX_W;
    uv[i * 2 + 1] = pos.getY(i) / L;
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return setPaperGroups(geo);
}

// Copertura ad arco pieno. Shape in XY, hinge a y=0.
function makeLidGeometry(): THREE.BufferGeometry {
  const hw = LID_W / 2;
  const s = new THREE.Shape();
  s.moveTo(-hw, 0);
  s.lineTo(-hw, LID_STRAIGHT);
  for (let i = 1; i <= ARC; i++) {
    const a = Math.PI - (Math.PI * i) / ARC; // π..0 → cupola verso l'alto
    s.lineTo(Math.cos(a) * hw, LID_STRAIGHT + Math.sin(a) * hw);
  }
  s.lineTo(hw, 0);
  s.lineTo(-hw, 0);
  return setPaperGroups(
    new THREE.ExtrudeGeometry(s, {
      depth: FLAP_T,
      steps: 1,
      bevelEnabled: false,
    }),
  );
}

// Profilo laterale: cerniera verticale a x=0, estremità libera rastremata.
// Un piccolo taglio in alto e in basso rende visibile il distacco dal corpo.
function makeTabGeometry(): THREE.BufferGeometry {
  const s = new THREE.Shape();
  s.moveTo(0, 0.005);
  s.lineTo(TAB_H * 0.78, 0.019);
  s.quadraticCurveTo(TAB_H, 0.023, TAB_H, 0.039);
  s.lineTo(TAB_H, CASE_TOP_Y - 0.035);
  s.quadraticCurveTo(
    TAB_H,
    CASE_TOP_Y - 0.019,
    TAB_H * 0.78,
    CASE_TOP_Y - 0.015,
  );
  s.lineTo(0, CASE_TOP_Y - 0.004);
  s.closePath();
  return setPaperGroups(
    new THREE.ExtrudeGeometry(s, {
      depth: FLAP_T,
      steps: 1,
      bevelEnabled: false,
      curveSegments: 6,
    }),
  );
}

/**
 * Solo la geometria dell'astuccio (nessuna interazione): la usano sia la scena
 * di gioco (dentro <Scatolina>, trascinabile) sia la vista di debug (?debug=box).
 */
export function ScatolinaMesh() {
  const [frontImg, underImg] = useTexture([FRONT_URL, UNDER_URL], (loaded) => {
    for (const tex of Array.isArray(loaded) ? loaded : [loaded]) {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
    }
  });

  // Cartoncino blu navy dei lati senza stampa (in tinta con le foto).
  const navy = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#252c4e",
        roughness: 0.85,
        metalness: 0,
        side: THREE.DoubleSide,
      }),
    [],
  );
  const grain = useMemo(() => makePaperGrain(), []);
  useEffect(() => () => grain.dispose(), [grain]);
  const lidGrain = useMemo(() => makePaperGrain(true), []);
  useEffect(() => () => lidGrain.dispose(), [lidGrain]);

  // La mezzaluna deve distinguersi dalle carte anche nella vista di gioco:
  // fibra più larga e contrastata, tono caldo e micro-rilievo più leggibile.
  const lidPaper = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#eee7d9",
        map: lidGrain,
        bumpMap: lidGrain,
        bumpScale: 0.0012,
        roughness: 0.98,
        metalness: 0,
      }),
    [lidGrain],
  );
  useEffect(() => () => lidPaper.dispose(), [lidPaper]);

  // Interno del cartone (copertura ribaltata e linguette: si vede il retro).
  const paper = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#f6f3ed",
        map: grain,
        bumpMap: grain,
        bumpScale: 0.00035,
        roughness: 0.94,
        metalness: 0,
      }),
    [grain],
  );
  const cover = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        map: frontImg,
        roughness: 0.82,
        metalness: 0,
        side: THREE.DoubleSide,
      }),
    [frontImg],
  );
  // Parete +Z: stampa del fondo solo sulla faccia rivolta alla camera.
  // Ordine facce di boxGeometry: +X, -X, +Y, -Y, +Z, -Z.
  const frontWallMats = useMemo(() => {
    const under = new THREE.MeshStandardMaterial({
      map: underImg,
      roughness: 0.85,
      metalness: 0,
    });
    return [navy, navy, paper, navy, under, paper];
  }, [underImg, navy, paper]);

  const topPanel = useMemo(() => makeTopPanelGeometry(), []);
  const lid = useMemo(() => makeLidGeometry(), []);
  const tab = useMemo(() => makeTabGeometry(), []);

  return (
    <group>
      {/* Fondo dell'astuccio (sotto il mazzo). */}
      <mesh position={[0, -BASE_T / 2, 0]} material={navy}>
        <boxGeometry args={[BOX_W, BASE_T, BOX_D]} />
      </mesh>

      {/* Pareti lunghe (sinistra/destra) → spessore visibile dell'astuccio. */}
      <mesh
        position={[-(HALF_X - WALL_T / 2), CASE_TOP_Y / 2, OPENING_LEN / 2]}
        material={[paper, navy, paper, paper, navy, paper]}
      >
        <boxGeometry args={[WALL_T, CASE_TOP_Y, COVER_LEN]} />
      </mesh>
      <mesh
        position={[HALF_X - WALL_T / 2, CASE_TOP_Y / 2, OPENING_LEN / 2]}
        material={[navy, paper, paper, paper, navy, paper]}
      >
        <boxGeometry args={[WALL_T, CASE_TOP_Y, COVER_LEN]} />
      </mesh>

      {/* Parete chiusa (+Z, verso la camera): fondo col codice a barre. */}
      <mesh
        position={[0, CASE_TOP_Y / 2, HALF_Z - WALL_T / 2]}
        material={frontWallMats}
      >
        <boxGeometry args={[BOX_W, CASE_TOP_Y, WALL_T]} />
      </mesh>

      {/* Pannello superiore: copertina integra, unico ritaglio il notch. */}
      <mesh
        geometry={topPanel}
        material={[cover, paper, paper]}
        position={[0, CASE_TOP_Y, HALF_Z]}
        rotation={[-Math.PI / 2, 0, 0]}
      />

      {/* Copertura ad arco incernierata sul retro e adagiata sul feltro. */}
      <mesh
        geometry={lid}
        material={[lidPaper, navy, paper]}
        position={[0, LID_HINGE_Y, -HALF_Z]}
        rotation={[-Math.PI / 2 + LID_TILT, 0, 0]}
      />

      {/* Lembi aperti verso l'esterno, blu fuori e cartoncino bianco dentro. */}
      <mesh
        geometry={tab}
        material={[paper, navy, paper]}
        position={[-(HALF_X - WALL_T / 2), 0, TAB_Z]}
        rotation={[0, Math.PI / 2 + TAB_SPLAY, 0]}
      />
      <mesh
        geometry={tab}
        material={[navy, paper, paper]}
        position={[HALF_X - WALL_T / 2, 0, TAB_Z]}
        rotation={[0, Math.PI / 2 - TAB_SPLAY, 0]}
      />
    </group>
  );
}
