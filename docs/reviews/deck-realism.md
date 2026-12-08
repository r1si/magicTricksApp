# Verifica visiva del mazzo — 5 settembre 2026

La base è convincente e non richiede una ricostruzione. Valutazione basata sul
codice e su screenshot Chrome/WebGL: vista mobile del mazzo e astuccio isolato
in `/games/acaan?debug=box`. Non costituisce una verifica su dispositivo Android
fisico, né una prova completa dei gesti o delle animazioni.

## Cosa conservare

- Texture fotografiche della confezione e del dorso: danno identità e dettaglio.
- Pila composta da carte con geometria arrotondata, piccoli disallineamenti e
  bordi visibili: in vista mobile il risultato è già credibile.
- Rendering instanziato della pila e limite al DPR: mantengono contenuto il costo.
- Apertura sul lato di uscita del mazzo: l'impostazione geometrica è coerente.

## Miglioramenti in ordine di impatto

1. **Linguette laterali.** In `ScatolinaMesh.tsx`, `TAB_W = 0.011` è appena
   l'1,8% della larghezza della scatola (0,6). Nella vista di debug sembrano
   antenne. Modellarle come lembi di cartoncino più larghi, rastremati, con una
   cerniera coerente con la parete laterale, migliorerebbe subito la silhouette.
2. **Aletta principale.** La semicirconferenza piena produce una forma a cupola.
   Una sezione rettangolare piegata che copra lo spessore del mazzo, seguita da
   una linguetta di chiusura con angoli arrotondati, renderebbe più leggibile la
   funzione del pezzo. Verificare la sagoma con una foto dell'astuccio reale.
3. **Interni e tagli.** Pareti interne e fondo usano il navy esterno; il pannello
   estruso applica la stampa anche ai bordi e al retro. Separare stampa esterna,
   carta interna avorio e bordo di taglio darebbe un'apertura più credibile.
   Aletta e linguette sono superfici senza spessore: un'estrusione minima basta.
4. **Pieghe e ombre.** Aggiungere una lieve variazione di tono sulle pieghe e
   presso le cerniere. Preferire materiali/geometria leggeri prima di introdurre
   postprocessing o ombre dinamiche più costose su telefono.

Secondariamente: le carte distribuite hanno spessore 0,006 contro 0,0026 della
pila (circa 2,3 volte), scelta deliberata per leggibilità. Valutarne una riduzione
solo guardando il flip sul telefono; la vista statica non basta a giustificarla.

Nessuna modifica alla scena era stata applicata durante la revisione iniziale.
La Predizione usa un foglio/canvas, non questo modello 3D. La versione Android
presente nel repository è Capacitor con WebView Next.js, non React Native.

## Riferimenti acquisiti

- [Astuccio aperto isolato](acaan-box-current.png)
- [Mazzo in vista mobile](acaan-mobile-current.png)

## Ritocco successivo sulla base delle foto reali

Su richiesta dell'utente, mantenuta la mezzaluna e aggiunta una grana procedurale
fine con micro-rilievo alle superfici interne di cartoncino. Le pareti lunghe ora
terminano al bordo del pannello: i lembi laterali sono geometrie separate, sottili,
rastremate e aperte verso l'esterno, collegate al corpo solo lungo la piega.
Esterno blu, interno bianco caldo e bordo di taglio chiaro; anche la mezzaluna
ha spessore e materiali distinti sulle due facce. Nessuna nuova immagine di rete
o passata di postprocessing.

Verifiche: TypeScript, ESLint sul componente e ispezione Chrome/WebGL frontale e
laterale. Non verificato su dispositivo fisico.

- [Linguette separate, vista laterale](acaan-box-paper-side.png)
