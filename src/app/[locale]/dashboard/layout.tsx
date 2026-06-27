import type { Metadata } from "next";
import { ReactNode } from "react";
import { RoleProvider } from "@/components/dashboard/RoleContext";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

export const metadata: Metadata = {
  title: "Dashboard — DemoClinic",
  description: "DemoClinic boshqaruv paneli.",
};

interface Props {
  children: ReactNode;
}

export default function DashboardLayout({ children }: Props) {
  return (
    <RoleProvider>
      <DashboardShell>{children}</DashboardShell>
    </RoleProvider>
  );
}
