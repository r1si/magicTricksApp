"use client";

import { Keyline } from "@/components/Keyline";
import { Rich, useDict } from "@/lib/i18n";
import { FlipForceStudioPanel } from "./FlipForceStudioPanel";

// Dossier del mago per "La Predizione" (modulo Flip Force): il metodo, lo
// studio di configurazione (out, mappa, calibrazione, banco di prova) e la
// routine di scena.

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-gold-500/90 font-mono text-xs tracking-[0.18em] uppercase">
      {children}
    </p>
  );
}

/** Il telefono a faccia in giù visto dall'alto, con i quattro bordi-trigger. */
function EdgeFigure() {
  const dict = useDict();
  const t = dict.flipForceSecret;
  const edge =
    "text-ivory-50/70 font-mono text-[0.65rem] tracking-wider uppercase";
  return (
    <Keyline className="flex flex-col items-center gap-3 p-6">
      <span className={edge}>{t.edgeTop}</span>
      <div className="flex items-center gap-4">
        <span className={`${edge} rotate-180 [writing-mode:vertical-rl]`}>
          {t.edgeLeft}
        </span>
        <div className="border-ivory-50/40 bg-felt-900/50 relative h-40 w-24 rounded-xl border-[1.5px]">
          {/* Fotocamera posteriore: il telefono è a faccia in giù. */}
          <span className="border-ivory-50/40 absolute top-2 left-2 h-4 w-4 rounded-full border-[1.5px]" />
          <span className="text-ivory-50/45 absolute inset-0 grid place-items-center px-2 text-center text-[0.6rem] leading-tight">
            {t.faceDown}
          </span>
        </div>
        <span className={`${edge} [writing-mode:vertical-rl]`}>
          {t.edgeRight}
        </span>
      </div>
      <span className={edge}>{t.edgeBottom}</span>
      <p className="text-ivory-50/55 max-w-xs text-center text-xs">
        <Rich text={t.edgeCaption} />
      </p>
    </Keyline>
  );
}

export default function FlipForceSecret() {
  const dict = useDict();
  const t = dict.flipForceSecret;

  return (
    <div className="flex flex-col gap-10">
      {/* Intro */}
      <section className="flex flex-col gap-3">
        <Eyebrow>{t.secretEyebrow}</Eyebrow>
        <h1 className="text-display text-display-xl">
          {dict.secrets["la-predizione"].title}
        </h1>
        <p className="text-ivory-50/70">
          <Rich text={t.intro} />
        </p>
      </section>

      {/* Il metodo */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Eyebrow>{t.methodEyebrow}</Eyebrow>
          <h2 className="text-display text-title">{t.methodTitle}</h2>
        </div>
        <p className="text-ivory-50/70">
          <Rich text={t.methodBody} />
        </p>
        <EdgeFigure />
      </section>

      {/* Studio: out, mappa, calibrazione, banco di prova */}
      <FlipForceStudioPanel />

      {/* Esecuzione */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Eyebrow>{t.routineEyebrow}</Eyebrow>
          <h2 className="text-display text-title">{t.executionTitle}</h2>
        </div>
        <ol className="flex flex-col gap-3">
          {t.steps.map((s, i) => (
            <li key={s.t}>
              <Keyline className="flex gap-4 p-4">
                <span className="text-display bg-felt-900/60 text-gold-500 flex h-9 w-9 shrink-0 items-center justify-center rounded-full">
                  {i + 1}
                </span>
                <span className="flex flex-col gap-1">
                  <span className="text-display text-sm">{s.t}</span>
                  <span className="text-ivory-50/65 text-sm">{s.d}</span>
                </span>
              </Keyline>
            </li>
          ))}
        </ol>
      </section>

      {/* Consigli */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Eyebrow>{t.stageEyebrow}</Eyebrow>
          <h2 className="text-display text-title">{t.tipsTitle}</h2>
        </div>
        <ul className="flex flex-col gap-3">
          {t.tips.map((tip) => (
            <li key={tip} className="text-ivory-50/70 flex gap-3">
              <span aria-hidden className="text-gold-500 mt-1">
                ◆
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Checklist pre-show */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Eyebrow>{t.checklistEyebrow}</Eyebrow>
          <h2 className="text-display text-title">{t.checklistTitle}</h2>
        </div>
        <Keyline className="p-4">
          <ul className="flex flex-col gap-2.5">
            {t.checklist.map((item) => (
              <li key={item} className="text-ivory-50/70 flex gap-3 text-sm">
                <span aria-hidden className="text-gold-500">
                  ☐
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </Keyline>
      </section>

      <p className="border-ivory-50/10 text-ivory-50/40 border-t pt-6 text-center font-mono text-xs tracking-wider uppercase">
        {dict.common.keepSecret}
      </p>
    </div>
  );
}
