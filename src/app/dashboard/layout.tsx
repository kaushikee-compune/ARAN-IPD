import { IpdShell } from "@/components/ipd-shell/IpdShell";
import type { ReactNode } from "react";

export default function DashboardLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return <IpdShell>{children}</IpdShell>;
}
