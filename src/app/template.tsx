import type { ReactNode } from "react";
import { PageTransition } from "@/components/transition/PageTransition";

/** Remounts on every route change → replays the enter animation. */
export default function Template({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
