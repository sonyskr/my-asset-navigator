import type { ReactNode } from "react";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-transparent">
      <SidebarNav />
      <div className="md:pl-72">
        <main className="px-4 py-5 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
