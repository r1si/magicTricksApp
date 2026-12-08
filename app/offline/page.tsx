import type { Metadata } from "next";
import { OfflineContent } from "./OfflineContent";

export const metadata: Metadata = { title: "Offline · Trucchi di Magia" };

// Offline shell: mostrata dal service worker quando manca la rete.
export default function OfflinePage() {
  return <OfflineContent />;
}
