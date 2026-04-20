"use client";

import { useState } from "react";
import { AuthGuard } from "@/components/AuthGuard";
import { MobileSidebar } from "@/components/layout/MobileSidebar";
import { Navbar } from "@/components/layout/Navbar";
import { Sidebar } from "@/components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <AuthGuard>
      <div className="min-h-screen bg-surface">
        <MobileSidebar
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
        />
        <div className="flex">
          <div className="hidden lg:fixed lg:inset-y-0 lg:z-40 lg:flex lg:w-[260px] lg:flex-col">
            <Sidebar />
          </div>
          <div className="flex min-h-screen flex-1 flex-col lg:pl-[260px]">
            <Navbar onMenuClick={() => setMobileOpen(true)} />
            <main className="flex-1 p-4 lg:p-8">{children}</main>
          </div>
        </div>
      </div>
    </AuthGuard>
  );
}
