"use client";

import { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg">
      <div className="px-4 py-6 max-w-sm mx-auto">
        {children}
      </div>
    </div>
  );
}
