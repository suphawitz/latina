"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Reloads land mid-page after hydration (scrollRestoration gotcha): set
 * manual restoration and jump to top on every route change.
 */
export function ScrollRestoration() {
  const pathname = usePathname();

  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
