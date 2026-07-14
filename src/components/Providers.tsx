"use client";

import { LayoutGroup } from "framer-motion";

export function Providers({ children }: { children: React.ReactNode }) {
  return <LayoutGroup id="site">{children}</LayoutGroup>;
}
