import { IpdShell } from "@/components/ipd-shell/IpdShell";
import type { ReactNode } from "react";

export default function AdmissionsLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return <IpdShell>{children}</IpdShell>;
}
