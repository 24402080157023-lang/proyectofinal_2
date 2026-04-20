"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  BookOpen,
  Calendar,
  FileText,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAlumnoStore } from "@/store/alumnoStore";
import { useAuthStore } from "@/store/authStore";
import { useRouter } from "next/navigation";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/calificaciones", label: "Calificaciones", icon: GraduationCap },
  { href: "/horario", label: "Horario", icon: Calendar },
  { href: "/tramites", label: "Trámites", icon: FileText },
  { href: "/avisos", label: "Avisos", icon: Bell },
  { href: "/perfil", label: "Perfil", icon: User },
];

export interface SidebarProps {
  onNavigate?: () => void;
}

export function Sidebar({ onNavigate }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const alumno = useAlumnoStore((s) => s.alumno);
  const logout = useAuthStore((s) => s.logout);

  function handleLogout() {
    logout();
    router.replace("/login");
    onNavigate?.();
  }

  return (
    <aside className="flex h-full w-[260px] flex-col border-r border-gray-800 bg-[#0A0A0A] text-gray-100">
      <div className="border-b border-gray-800 p-5">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-soft">
            <BookOpen className="h-5 w-5" aria-hidden />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-secondary">
              CeCyTe BC
            </p>
            <p className="text-sm font-bold leading-tight text-white">
              Portal Estudiantil
            </p>
          </div>
        </div>
        <div className="mt-4 rounded-lg bg-gray-900/80 p-3">
          <p className="truncate text-sm font-medium text-white">
            {alumno.nombre} {alumno.apellidos}
          </p>
          <p className="text-xs text-gray-400">Mat. {alumno.matricula}</p>
        </div>
      </div>

      <nav className="flex-1 space-y-0.5 overflow-y-auto p-3">
        {nav.map(({ href, label, icon: Icon }) => {
          const isActive =
            href === "/dashboard"
              ? pathname === "/dashboard"
              : pathname === href || pathname.startsWith(`${href}/`);

          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/25 text-white ring-1 ring-primary/40"
                  : "text-gray-400 hover:bg-gray-900 hover:text-white",
              )}
            >
              <Icon className="h-5 w-5 shrink-0" aria-hidden />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-gray-800 p-3">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-gray-400 transition-colors hover:bg-secondary/20 hover:text-secondary"
        >
          <LogOut className="h-5 w-5 shrink-0" aria-hidden />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
}
