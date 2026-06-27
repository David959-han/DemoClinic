"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Role = "super-admin" | "clinic-admin" | "doctor" | "nurse" | "pharmacist" | "lab-tech" | "receptionist";

interface RoleContextValue {
  role: Role;
  setRole: (r: Role) => void;
}

const RoleContext = createContext<RoleContextValue>({ role: "clinic-admin", setRole: () => {} });

export function RoleProvider({ children }: { children: ReactNode }) {
  const [role, setRoleState] = useState<Role>("clinic-admin");

  useEffect(() => {
    const saved = localStorage.getItem("demo_role") as Role | null;
    if (saved) setRoleState(saved);
  }, []);

  const setRole = (r: Role) => {
    setRoleState(r);
    localStorage.setItem("demo_role", r);
  };

  return <RoleContext.Provider value={{ role, setRole }}>{children}</RoleContext.Provider>;
}

export const useRole = () => useContext(RoleContext);
