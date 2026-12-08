import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { SECRETS } from "@/config/secrets.config";
import { BackToCollectionLink } from "../BackToCollectionLink";
import AcaanSecret from "../_content/acaan";
import FlipForceSecret from "../_content/flip-force";

// Registro dei contenuti: slug → dossier. I segreti sono pagine perlopiù
// statiche → server component; le parti interattive (es. lo studio di Flip
// Force) sono client component annidati.
const CONTENT: Record<string, ComponentType> = {
  acaan: AcaanSecret,
  "la-predizione": FlipForceSecret,
};

type Params = { params: Promise<{ slug: string }> };

// Con l'export statico (build mobile) non esistono route a runtime: gli slug
// dei segreti sono tutti pre-generati, fuori lista → 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return SECRETS.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const s = SECRETS.find((x) => x.slug === slug);
  return {
    title: s ? `Il segreto di ${s.title} · Trucchi di Magia` : "Segreto",
  };
}

export default async function SecretPage({ params }: Params) {
  const { slug } = await params;
  const Content = CONTENT[slug];
  if (!Content) notFound();

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 px-4 py-8">
      <BackToCollectionLink />
      <Content />
    </main>
  );
}
