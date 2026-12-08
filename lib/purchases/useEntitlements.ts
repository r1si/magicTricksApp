"use client";

import { useEffect } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getPurchaseService } from "./index";
import type { EntitlementId } from "./types";

const ENTITLEMENTS_QUERY_KEY = ["entitlements"] as const;

/**
 * Hook con cui il resto dell'app legge gli sblocchi. Esempio:
 *
 *   const { has, isLoading } = useEntitlements();
 *   if (!has("premium")) return <Paywall />;
 *
 * Non conosce il provider: parla solo con `PurchaseService` e si riallinea da
 * solo quando gli entitlement cambiano (acquisto, restore, refund).
 */
export function useEntitlements() {
  const queryClient = useQueryClient();

  const { data, isPending } = useQuery({
    queryKey: ENTITLEMENTS_QUERY_KEY,
    queryFn: () => getPurchaseService().getEntitlements(),
    // Gli entitlement cambiano solo via `onChange`: niente refetch periodici.
    staleTime: Infinity,
  });

  useEffect(() => {
    return getPurchaseService().onChange((entitlements) => {
      queryClient.setQueryData(ENTITLEMENTS_QUERY_KEY, entitlements);
    });
  }, [queryClient]);

  const entitlements: EntitlementId[] = data ?? [];

  return {
    /** Entitlement attivi (vuoto finché la query non risolve). */
    entitlements,
    /** True mentre la prima lettura è in corso. */
    isLoading: isPending,
    /** Shortcut: l'entitlement è attivo? */
    has: (id: EntitlementId) => entitlements.includes(id),
  };
}
