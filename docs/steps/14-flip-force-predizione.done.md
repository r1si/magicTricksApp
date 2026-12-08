# Step 14 — "La Predizione" (modulo Flip Force)

> Secondo gioco della collezione: predizione multiple-out pilotata dai sensori
> di movimento. Il mago scarabocchia una finta predizione, posa il telefono a
> faccia in giù e la direzione da cui lo solleva decide quale predizione
> pre-registrata appare sul foglio.

## Obiettivo
- Sensor Engine **riutilizzabile** (`lib/sensors/`): macchina a stati
  `ARMED → FACE_DOWN → LIFTING → DONE`, filtro passa-basso, calibrazione a
  runtime del riferimento "faccia in giù" (immune alle differenze di segno
  iOS/Android), latch immutabile della direzione, zona morta diagonale,
  ri-armo pulito, set B via tocco.
- Gioco (`app/flip-force/`): finto scarabocchio su block-notes, gesto
  mascherato d'uscita (doppio tap a due dita o doppio tap nell'angolo),
  schermo nero pieno in ARMED, wake lock con ri-acquisizione, fullscreen +
  orientation lock best-effort, rivelazione senza alcun elemento UI, reset
  long-press 3 s, abort con shake entro 2 s, fallback out di DEFAULT.
- Dossier (`/segreti/la-predizione`): spiegazione del metodo, editor degli out
  (tratti vettoriali con replay), routine multiple con mappatura
  direzione→out, calibrazione soglie (angolo di latch, stabilità, inversione
  assi, strategia ambiguo), banco di prova con debug overlay live e checklist
  pre-show.

## File principali
- `lib/sensors/flipForceEngine.ts` · `lib/sensors/vec.ts` ·
  `lib/sensors/motionPermission.ts` · `lib/wakeLock.ts`
- `app/flip-force/FlipForceGame.tsx` + `components/` + `logic/` + `state/`
- `app/segreti/_content/flip-force.tsx` + `FlipForceStudioPanel.tsx`
- Registrazioni: `config/games.config.ts`, `config/secrets.config.ts`,
  `components/GameLoader.tsx`, `app/segreti/[slug]/page.tsx`

## Criteri di accettazione (verificati)
- [x] `npm run typecheck` pulito
- [x] `npm run lint` pulito
- [x] `npm run test` — motore testato con serie sintetiche a 60 Hz (flip nelle
      4 direzioni, ambiguo→default, tocco/set B, ripensamento con ri-armo,
      inversione assi, reset)
- [x] `npm run build` — route `/games/la-predizione` e
      `/segreti/la-predizione` generate
- [ ] Collaudo su dispositivo reale (matrice §7 della specifica: iPhone/Android
      × tavolo rigido/morbido × 4 direzioni × 10 ripetizioni) — si fa dal
      banco di prova nel dossier
