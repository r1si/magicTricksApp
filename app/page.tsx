"use client";

import { GAMES, availableCount } from "@/config/games.config";
import { GameCard } from "@/components/GameCard";
import { SecretFab } from "@/components/SecretFab";
import { LanguageMenu } from "@/components/LanguageMenu";
import { fmt, useDict } from "@/lib/i18n";

export default function Home() {
  const dict = useDict();
  const label = `${fmt(
    availableCount === 1 ? dict.home.availableOne : dict.home.availableOther,
    { count: availableCount },
  )} · ${dict.home.moreComing}`;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-9 px-4 py-12">
      <LanguageMenu />

      <header className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-display text-display-xl">{dict.common.appName}</h1>
        <p className="text-ivory-50/55 font-mono text-xs tracking-wider uppercase">
          {label}
        </p>
      </header>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {GAMES.map((game, i) => (
          <li key={game.slug}>
            <GameCard game={game} index={i} />
          </li>
        ))}
      </ul>

      <SecretFab />
    </main>
  );
}
