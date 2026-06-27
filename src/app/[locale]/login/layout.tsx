import type { Metadata } from "next";
import { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Kirish — DemoClinic",
  description: "DemoClinic tizimiga kiring. Super Admin, Klinika Admin va Shifokor rollari mavjud.",
};

export default function LoginLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
