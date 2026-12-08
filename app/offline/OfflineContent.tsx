"use client";

import { SuitIcon } from "@/components/icons/SuitIcon";
import { useDict } from "@/lib/i18n";

export function OfflineContent() {
  const dict = useDict();
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-5 p-6 text-center">
      <SuitIcon suit="spades" size={48} className="text-ivory-50/40" />
      <h1 className="text-display text-title">{dict.offline.title}</h1>
      <p className="text-ivory-50/60 max-w-sm text-balance">
        {dict.offline.body}
      </p>
    </main>
  );
}
