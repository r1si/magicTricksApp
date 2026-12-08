"use client";

import Link from "next/link";
import { useDict } from "@/lib/i18n";

// Link di ritorno alla Home, in testa a ogni dossier (testo localizzato).
export function BackToCollectionLink() {
  const dict = useDict();
  return (
    <Link
      href="/"
      className="text-ivory-50/60 hover:text-ivory-50 inline-flex items-center gap-2 self-start text-sm transition-colors"
    >
      <span aria-hidden>←</span> {dict.common.backToCollection}
    </Link>
  );
}
