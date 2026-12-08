"use client";

import { Keyline } from "@/components/Keyline";
import { SuitIcon, type Suit } from "@/components/icons/SuitIcon";
import { Rich, useDict } from "@/lib/i18n";
import { AcaanSettingsPanel } from "./AcaanSettingsPanel";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-gold-500/90 font-mono text-xs tracking-[0.18em] uppercase">
      {children}
    </p>
  );
}

export default function AcaanSecret() {
  const dict = useDict();
  const t = dict.acaanSecret;

  // Quadrante → seme, come nel metodo (resolveCard.suitFromQuadrant).
  const quadrants: { pos: string; suit: Suit; label: string; col: string }[] = [
    {
      pos: t.quadrantPos.topLeft,
      suit: "hearts",
      label: t.suits.hearts,
      col: "text-wine-600",
    },
    {
      pos: t.quadrantPos.topRight,
      suit: "diamonds",
      label: t.suits.diamonds,
      col: "text-wine-600",
    },
    {
      pos: t.quadrantPos.bottomLeft,
      suit: "clubs",
      label: t.suits.clubs,
      col: "text-ivory-50",
    },
    {
      pos: t.quadrantPos.bottomRight,
      suit: "spades",
      label: t.suits.spades,
      col: "text-ivory-50",
    },
  ];

  const valueRows: { sec: string; res: string }[] = [
    { sec: "00 · 20 · 40", res: t.valueRows.zero },
    { sec: "1 – 13", res: t.valueRows.aceToKing },
    { sec: "14 – 19", res: t.valueRows.joker },
    { sec: "21 – 33", res: t.valueRows.cycleRepeats },
    { sec: "34 – 39", res: t.valueRows.joker },
    { sec: "41 – 53", res: t.valueRows.aceToKingShort },
    { sec: "54 – 59", res: t.valueRows.joker },
  ];

  return (
    <div className="flex flex-col gap-10">
      {/* Intro */}
      <section className="flex flex-col gap-3">
        <Eyebrow>{t.secretEyebrow}</Eyebrow>
        <h1 className="text-display text-display-xl">
          {dict.secrets.acaan.title}
        </h1>
        <p className="text-ivory-50/70">
          <Rich text={t.intro} />
        </p>
      </section>

      {/* Il seme */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Eyebrow>{t.suitEyebrow}</Eyebrow>
          <h2 className="text-display text-title">{t.suitTitle}</h2>
        </div>
        <p className="text-ivory-50/70">
          <Rich text={t.suitBody} />
        </p>
        <Keyline className="p-2">
          <div className="grid grid-cols-2 overflow-hidden rounded-[14px]">
            {quadrants.map((q, i) => (
              <div
                key={q.suit}
                className={`flex items-center gap-3 p-4 ${
                  i % 2 === 0 ? "border-r" : ""
                } ${i < 2 ? "border-b" : ""} border-ivory-50/10`}
              >
                <SuitIcon suit={q.suit} size={30} className={q.col} />
                <span className="flex flex-col">
                  <span className="text-display text-sm">{q.label}</span>
                  <span className="text-ivory-50/55 text-xs">{q.pos}</span>
                </span>
              </div>
            ))}
          </div>
        </Keyline>
      </section>

      {/* Il valore */}
      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <Eyebrow>{t.valueEyebrow}</Eyebrow>
          <h2 className="text-display text-title">{t.valueTitle}</h2>
        </div>
        <p className="text-ivory-50/70">{t.valueBody}</p>
        <Keyline className="overflow-hidden p-0">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-ivory-50/12 text-ivory-50/55 border-b">
                <th className="p-3 font-mono text-xs font-medium tracking-wider uppercase">
                  {t.tableSeconds}
                </th>
                <th className="p-3 font-mono text-xs font-medium tracking-wider uppercase">
                  {t.tableCard}
                </th>
              </tr>
            </thead>
            <tbody>
              {valueRows.map((r) => (
                <tr
                  key={r.sec}
                  className="border-ivory-50/8 border-b last:border-0"
                >
                  <td className="text-gold-300 p-3 font-mono">{r.sec}</td>
                  <td className="text-ivory-50/80 p-3">{r.res}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Keyline>
        <p className="text-ivory-50/55 text-sm">
          <Rich text={t.ruleOfThumb} />
        </p>
      </section>

      {/* Modalità di integrazione (configurazione) */}
      <AcaanSettingsPanel />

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

      <p className="border-ivory-50/10 text-ivory-50/40 border-t pt-6 text-center font-mono text-xs tracking-wider uppercase">
        {dict.common.keepSecret}
      </p>
    </div>
  );
}
