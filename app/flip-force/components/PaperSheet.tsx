// Il "foglio" del mago: un block-notes avorio appoggiato sul feltro. È la
// stessa carta in ogni fase (scarabocchio, rivelazione, editor del dossier):
// lo spettatore deve riconoscere lo stesso supporto. Solo token del design
// system: righe in felt-900 e margine in wine-600, entrambi via color-mix.

const RULING: React.CSSProperties = {
  backgroundImage: [
    // Riga del margine sinistro, come su un vero block-notes.
    "linear-gradient(to right, transparent 0 2.5rem, color-mix(in srgb, var(--color-wine-600) 30%, transparent) 2.5rem calc(2.5rem + 1px), transparent calc(2.5rem + 1px))",
    // Rigatura orizzontale, appena percettibile.
    "repeating-linear-gradient(to bottom, transparent 0 2rem, color-mix(in srgb, var(--color-felt-900) 9%, transparent) 2rem calc(2rem + 1px))",
  ].join(", "),
};

export function PaperSheet({
  className = "",
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className={`bg-ivory-50 ${className}`} style={RULING}>
      {children}
    </div>
  );
}
