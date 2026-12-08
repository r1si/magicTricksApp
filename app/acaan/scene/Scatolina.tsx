"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { TOP_Y, TABLE_Y } from "./decks/cardModel";
import { initialCardControl } from "./decks/types";
import {
  ScatolinaMesh,
  HALF_X as BOX_HALF_X,
  HALF_Z as BOX_HALF_Z,
  BOX_W,
  BOX_D,
  CASE_TOP_Y,
} from "./ScatolinaMesh";

// Catcher invisibile largo: intercetta il puntatore ovunque (scherma il mazzo
// sotto), ma lo SWIPE parte solo se il tocco cade sull'impronta della scatola
// (proiezione sul piano del pannello, vedi handlePointerDown).
const CATCH_Y = TOP_Y + 0.06;
const CATCH_SIZE = 4;

// Piano del pannello superiore: qui si proietta il tocco per decidere se è
// sopra la scatola e in quale quadrante (stessa convenzione uv della carta:
// u 0→1 = sinistra→destra, v 0→1 = alto→basso schermo).
const PANEL_PLANE = new THREE.Plane(new THREE.Vector3(0, 1, 0), -CASE_TOP_Y);

// Debug (?debug=quadrants): overlay colorato dei quadranti sul pannello.
const SHOW_QUADRANTS =
  typeof window !== "undefined" &&
  new URLSearchParams(window.location.search).get("debug") === "quadrants";

// Bersaglio fuori campo: la scatola scivola verso l'osservatore (giù sullo
// schermo) e sparisce, lasciando il mazzo.
const OFF = new THREE.Vector3(0, -0.15, 3.4);

const CLAMP_Z = 1.3;
const DRAG_THRESHOLD = 6;

const TABLE_PLANE = new THREE.Plane(new THREE.Vector3(0, 1, 0), -TABLE_Y);
const _ndc = new THREE.Vector2();
const _hit = new THREE.Vector3();

const DRAG_SPRING = 190;
const DRAG_DAMPING = 24;
const OFF_SPRING = 150;
const OFF_DAMPING = 22;

const dampTo = (current: number, target: number, lambda: number, dt: number) =>
  THREE.MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));

function stepSpring(
  position: THREE.Vector3,
  target: THREE.Vector3,
  velocity: THREE.Vector3,
  spring: number,
  damping: number,
  dt: number,
) {
  velocity.x += ((target.x - position.x) * spring - velocity.x * damping) * dt;
  velocity.y += ((target.y - position.y) * spring - velocity.y * damping) * dt;
  velocity.z += ((target.z - position.z) * spring - velocity.z * damping) * dt;
  position.x += velocity.x * dt;
  position.y += velocity.y * dt;
  position.z += velocity.z * dt;
}

export type BoxGrabInfo = {
  /** Posizione schermo (px) dove parte lo swipe — quadrante "schermo". */
  clientX: number;
  clientY: number;
  /**
   * Punto di presa sull'impronta della scatola, uv 0..1 nella stessa
   * convenzione della carta (u: sx→dx, v: alto→basso) — quadrante "carta".
   */
  u: number;
  v: number;
};

type ScatolinaProps = {
  /**
   * Inizio del gesto sulla scatola (solo se il tocco cade sulla scatola): il
   * gioco registra istante (valore) e punto di presa (seme), validi al rilascio.
   */
  onGrab: (info: BoxGrabInfo) => void;
  /** Swipe completato: la scatola scivola fuori campo (valore confermato). */
  onReleased: () => void;
  /** Scatola uscita dallo schermo: si passa alla fase di gioco. */
  onExited: () => void;
};

/**
 * Scatolina aperta che lascia intravedere il mazzo reale dall'apertura (vista
 * e camera invariate). Si SFILA soltanto: il gesto verso il basso la fa
 * scorrere lungo +Z (mai di lato né indietro) e al rilascio scivola fuori
 * dallo schermo: il mazzo, fermo, esce dal lato aperto senza compenetrazioni.
 * È solo scenografia d'avvio: il mazzo interattivo vero resta quello sotto.
 */
export function Scatolina({ onGrab, onReleased, onExited }: ScatolinaProps) {
  const grp = useRef<THREE.Group>(null);
  const control = useRef(initialCardControl());
  const { camera, raycaster } = useThree();
  const gesture = useRef({
    pointerId: null as number | null,
    startX: 0,
    startY: 0,
    // Offset Z tra punto di presa e centro scatola: la scatola si sfila da
    // dove la afferri, senza saltare sotto il dito.
    grabZ: 0,
    dragging: false,
  });
  const motion = useRef({
    target: new THREE.Vector3(0, 0, 0),
    velocity: new THREE.Vector3(),
    released: false,
    exited: false,
  });

  useFrame((_, delta) => {
    const g = grp.current;
    if (!g) return;
    const m = motion.current;
    const dt = Math.min(delta, 1 / 30);
    const clamp = THREE.MathUtils.clamp;

    if (m.released) {
      stepSpring(g.position, OFF, m.velocity, OFF_SPRING, OFF_DAMPING, dt);
      g.rotation.x = dampTo(g.rotation.x, -0.25, 10, dt);
      if (!m.exited && g.position.z > OFF.z - 0.25) {
        m.exited = true;
        onExited();
      }
      return;
    }

    const c = control.current;
    if (c.active) {
      _ndc.set(c.ndcX, c.ndcY);
      raycaster.setFromCamera(_ndc, camera);
      if (raycaster.ray.intersectPlane(TABLE_PLANE, _hit)) {
        // Estrazione guidata, non drag libero: la scatola scorre SOLO lungo
        // +Z (verso l'osservatore, giù sullo schermo), mai indietro né di
        // lato — così il mazzo esce sempre dall'apertura senza compenetrare
        // pareti (niente glitch di trasparenza).
        m.target.set(
          0,
          0,
          clamp(_hit.z - gesture.current.grabZ, 0, CLAMP_Z),
        );
        stepSpring(
          g.position,
          m.target,
          m.velocity,
          DRAG_SPRING,
          DRAG_DAMPING,
          dt,
        );
        const lagZ = m.target.z - g.position.z;
        g.rotation.x = dampTo(
          g.rotation.x,
          clamp(lagZ * 0.4, -0.18, 0.18),
          12,
          dt,
        );
      }
    } else {
      m.target.set(0, 0, 0);
      stepSpring(
        g.position,
        m.target,
        m.velocity,
        DRAG_SPRING,
        DRAG_DAMPING,
        dt,
      );
      g.rotation.x = dampTo(g.rotation.x, 0, 12, dt);
    }
  });

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    // stopPropagation SEMPRE: anche un tocco fuori dalla scatola non deve
    // raggiungere il mazzo sotto (il catcher continua a schermarlo).
    e.stopPropagation();
    if (motion.current.released) return;

    // Lo swipe parte solo SOPRA la scatola: proietta il tocco sul piano del
    // pannello e verifica che cada nell'impronta (che segue la scatola).
    if (!e.ray.intersectPlane(PANEL_PLANE, _hit)) return;
    const g = grp.current;
    const lx = _hit.x - (g?.position.x ?? 0);
    const lz = _hit.z - (g?.position.z ?? 0);
    if (Math.abs(lx) > BOX_HALF_X || Math.abs(lz) > BOX_HALF_Z) return;

    const ge = gesture.current;
    ge.pointerId = e.pointerId;
    ge.startX = e.nativeEvent.clientX;
    ge.startY = e.nativeEvent.clientY;
    ge.grabZ = lz;
    ge.dragging = false;
    control.current.ndcX = e.pointer.x;
    control.current.ndcY = e.pointer.y;
    (e.target as Element | undefined)?.setPointerCapture?.(e.pointerId);
    // Istante e punto di presa scelti: valore (secondi) e seme (quadrante) si
    // registrano qui — all'INIZIO dello swipe — e valgono al rilascio.
    onGrab({
      clientX: e.nativeEvent.clientX,
      clientY: e.nativeEvent.clientY,
      u: (lx + BOX_HALF_X) / BOX_W,
      v: (lz + BOX_HALF_Z) / BOX_D,
    });
  };

  const handlePointerMove = (e: ThreeEvent<PointerEvent>) => {
    const ge = gesture.current;
    if (ge.pointerId !== e.pointerId || motion.current.released) return;
    e.stopPropagation();
    // Lo sfilamento parte solo se il gesto va VERSO IL BASSO dello schermo:
    // movimenti laterali o verso l'alto non estraggono la scatola.
    const dy = e.nativeEvent.clientY - ge.startY;
    if (!ge.dragging && dy <= DRAG_THRESHOLD) return;
    ge.dragging = true;
    control.current.active = true;
    control.current.ndcX = e.pointer.x;
    control.current.ndcY = e.pointer.y;
  };

  const release = (e: ThreeEvent<PointerEvent>) => {
    (e.target as Element | undefined)?.releasePointerCapture?.(e.pointerId);
    const ge = gesture.current;
    const wasDragging = ge.dragging;
    ge.pointerId = null;
    ge.dragging = false;
    control.current.active = false;
    if (wasDragging && !motion.current.released) {
      motion.current.released = true;
      motion.current.velocity.set(0, 0, 0);
      onReleased();
    }
  };

  const handlePointerUp = (e: ThreeEvent<PointerEvent>) => {
    if (gesture.current.pointerId !== e.pointerId) return;
    e.stopPropagation();
    release(e);
  };

  return (
    <group
      ref={grp}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onLostPointerCapture={handlePointerUp}
    >
      {/* Catcher invisibile: cattura lo swipe ovunque e scherma il mazzo. */}
      <mesh position={[0, CATCH_Y, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[CATCH_SIZE, CATCH_SIZE]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* Astuccio aperto (geometria condivisa con la vista di debug). */}
      <ScatolinaMesh />

      {/* Debug (?debug=quadrants): i 4 quadranti del seme sul pannello.
          alto-sx ♥ rosso · alto-dx ♦ arancio · basso-sx ♣ verde · basso-dx ♠ blu */}
      {SHOW_QUADRANTS && (
        <group position={[0, CASE_TOP_Y + 0.005, 0]}>
          {(
            [
              [-1, -1, "#e0245e"], // ♥ alto-sx (z<0 = alto schermo)
              [1, -1, "#ff8c1a"], // ♦ alto-dx
              [-1, 1, "#2ecc71"], // ♣ basso-sx
              [1, 1, "#3b82f6"], // ♠ basso-dx
            ] as const
          ).map(([sx, sz, color]) => (
            <mesh
              key={`${sx}${sz}`}
              position={[(sx * BOX_HALF_X) / 2, 0, (sz * BOX_HALF_Z) / 2]}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <planeGeometry args={[BOX_HALF_X, BOX_HALF_Z]} />
              <meshBasicMaterial
                color={color}
                transparent
                opacity={0.4}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
}
