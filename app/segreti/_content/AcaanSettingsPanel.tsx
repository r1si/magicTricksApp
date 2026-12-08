"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { SuitIcon, type Suit } from "@/components/icons/SuitIcon";
import { Rich, useDict } from "@/lib/i18n";
import {
  useAcaanSettings,
  DEFAULT_SETTINGS,
  type AcaanSettings,
  type StartMode,
  type QuadrantRef,
  type ClockRef,
} from "@/app/acaan/state/settings";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-gold-500/90 font-mono text-xs tracking-[0.18em] uppercase">
      {children}
    </p>
  );
}

// Mappa quadrante → seme, come nel metodo (resolveCard.suitFromQuadrant).
const QUAD: { suit: Suit; col: string; at: string }[] = [
  { suit: "hearts", col: "text-wine-600", at: "top-2 left-2" },
  { suit: "diamonds", col: "text-wine-600", at: "top-2 right-2" },
  { suit: "clubs", col: "text-ivory-50", at: "bottom-2 left-2" },
  { suit: "spades", col: "text-ivory-50", at: "bottom-2 right-2" },
];

/** Immagine (still dal gioco) con i 4 quadranti dei semi sovrapposti. */
function QuadrantFigure({
  src,
  ratio,
  caption,
}: {
  src: string;
  ratio: string;
  caption: string;
}) {
  return (
    <figure className="flex flex-col gap-2">
      <div
        className="keyline relative overflow-hidden p-0"
        style={{ aspectRatio: ratio }}
      >
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 640px) 50vw, 240px"
          className="object-cover"
        />
        {/* Linee dei quadranti */}
        <span className="bg-ivory-50/30 absolute inset-y-0 left-1/2 w-px" />
        <span className="bg-ivory-50/30 absolute inset-x-0 top-1/2 h-px" />
        {/* Glifi dei semi negli angoli */}
        {QUAD.map((q) => (
          <span
            key={q.suit}
            className={`bg-felt-900/55 absolute ${q.at} rounded-full p-1.5`}
          >
            <SuitIcon suit={q.suit} size={18} className={q.col} />
          </span>
        ))}
      </div>
      <figcaption className="text-ivory-50/55 text-center text-xs">
        {caption}
      </figcaption>
    </figure>
  );
}

type Option<T extends string> = {
  value: T;
  label: string;
  desc: string;
  note?: string;
};

function SettingGroup<T extends string>({
  eyebrow,
  title,
  intro,
  options,
  value,
  defaultValue,
  defaultBadge,
  onChange,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  options: Option<T>[];
  value: T;
  defaultValue: T;
  defaultBadge: string;
  onChange: (v: T) => void;
  children?: React.ReactNode;
}) {
  const note = options.find((o) => o.value === value)?.note;
  return (
    <section className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="text-display text-title">{title}</h3>
      </div>
      <p className="text-ivory-50/70">{intro}</p>
      {children}
      <div
        role="radiogroup"
        aria-label={title}
        className="grid gap-3 sm:grid-cols-2"
      >
        {options.map((o) => {
          const selected = o.value === value;
          return (
            <button
              key={o.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(o.value)}
              className={`keyline ${selected ? "keyline-active" : ""} flex flex-col gap-1.5 p-4 text-left transition-[border-color,transform] duration-150 ease-out active:scale-[0.99]`}
            >
              <span className="flex items-center justify-between gap-2">
                <span
                  className={`text-display text-sm ${selected ? "text-gold-300" : "text-ivory-50"}`}
                >
                  {o.label}
                </span>
                <span className="flex items-center gap-1.5">
                  {o.value === defaultValue && (
                    <span className="text-ivory-50/45 font-mono text-[0.6rem] tracking-wider uppercase">
                      {defaultBadge}
                    </span>
                  )}
                  <span
                    aria-hidden
                    className={`grid h-4 w-4 place-items-center rounded-full border text-[0.6rem] ${
                      selected
                        ? "border-gold-500 text-gold-300"
                        : "border-ivory-50/30 text-transparent"
                    }`}
                  >
                    ✓
                  </span>
                </span>
              </span>
              <span className="text-ivory-50/60 text-xs">{o.desc}</span>
            </button>
          );
        })}
      </div>
      {note && (
        <p className="border-gold-500/40 text-gold-300/90 bg-gold-500/5 rounded-md border-l-2 px-3 py-2 text-sm">
          {note}
        </p>
      )}
    </section>
  );
}

/**
 * Pannello di configurazione del trucco: il mago sceglie COME integrare i
 * comandi. Le scelte persistono (localStorage) e il gioco le legge. Render
 * stabile lato server (valori di default) finché non è montato sul client →
 * niente mismatch di idratazione con i valori salvati.
 */
// True solo sul client (dopo l'idratazione): senza setState in un effetto, così
// il primo render client combacia col server (entrambi mostrano i default).
function useHydrated(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function AcaanSettingsPanel() {
  const hydrated = useHydrated();
  const dict = useDict();
  const t = dict.acaanSettings;

  const live = useAcaanSettings();
  const s: AcaanSettings = hydrated ? live : DEFAULT_SETTINGS;

  return (
    <section className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <Eyebrow>{t.eyebrow}</Eyebrow>
        <h2 className="text-display text-title">{t.title}</h2>
        <p className="text-ivory-50/70">{t.intro}</p>
      </div>

      <SettingGroup<StartMode>
        eyebrow={t.start.eyebrow}
        title={t.start.title}
        intro={t.start.intro}
        value={s.startMode}
        defaultValue={DEFAULT_SETTINGS.startMode}
        defaultBadge={dict.common.defaultBadge}
        onChange={live.setStartMode}
        options={[
          {
            value: "deck",
            label: t.start.deckLabel,
            desc: t.start.deckDesc,
            note: t.start.deckNote,
          },
          {
            value: "box",
            label: t.start.boxLabel,
            desc: t.start.boxDesc,
            note: t.start.boxNote,
          },
        ]}
      />

      <SettingGroup<QuadrantRef>
        eyebrow={t.quadrant.eyebrow}
        title={t.quadrant.title}
        intro={t.quadrant.intro}
        value={s.quadrant}
        defaultValue={DEFAULT_SETTINGS.quadrant}
        defaultBadge={dict.common.defaultBadge}
        onChange={live.setQuadrant}
        options={[
          {
            value: "card",
            label: t.quadrant.cardLabel,
            desc: t.quadrant.cardDesc,
          },
          {
            value: "screen",
            label: t.quadrant.screenLabel,
            desc: t.quadrant.screenDesc,
          },
        ]}
      >
        <div className="grid grid-cols-2 gap-4">
          <QuadrantFigure
            src="/segreti/acaan/card.png"
            ratio="180 / 215"
            caption={t.quadrant.captionCard}
          />
          <QuadrantFigure
            src="/segreti/acaan/screen.png"
            ratio="272 / 360"
            caption={t.quadrant.captionScreen}
          />
        </div>
      </SettingGroup>

      <section className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <Eyebrow>{t.time.eyebrow}</Eyebrow>
          <h3 className="text-display text-title">{t.time.title}</h3>
        </div>
        <p className="text-ivory-50/70">
          <Rich text={t.time.body} />
        </p>
      </section>

      <SettingGroup<ClockRef>
        eyebrow={t.clock.eyebrow}
        title={t.clock.title}
        intro={t.clock.intro}
        value={s.clock}
        defaultValue={DEFAULT_SETTINGS.clock}
        defaultBadge={dict.common.defaultBadge}
        onChange={live.setClock}
        options={[
          {
            value: "app",
            label: t.clock.appLabel,
            desc: t.clock.appDesc,
          },
          {
            value: "phone",
            label: t.clock.phoneLabel,
            desc: t.clock.phoneDesc,
            note: t.clock.phoneNote,
          },
        ]}
      />
    </section>
  );
}
