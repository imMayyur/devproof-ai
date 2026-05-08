"use client";

import { DashboardTopbar } from "@/components/dashboard/dashboard-topbar";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Session } from "next-auth";
import { ReactNode } from "react";

interface DashboardShellProps {
  session: Session;
  children: ReactNode;
}

export function DashboardShell({ session, children }: DashboardShellProps) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 lg:ml-64">
        <DashboardTopbar session={session} />
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
