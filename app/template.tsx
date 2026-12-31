import type { ReactNode } from "react";
import PageTransition from "@/components/PageTransition";

export default function RouteTemplate({ children }: { children: ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
