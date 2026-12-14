import type { ReactNode } from "react";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

/** Shared by every case study: the same smooth scrolling as the home page. Each page sets its own palette. */
export default function WorkLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <SmoothScrollProvider>{children}</SmoothScrollProvider>;
}
