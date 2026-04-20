"use client";

import { useMemo, useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import { ChevronDown, Menu, User } from "lucide-react";
import { useAlumnoStore } from "@/store/alumnoStore";
import { useAuthStore } from "@/store/authStore";
import { cn } from "@/lib/utils";

const TITLE_MAP: Record<string, string> = {
  "/dashboard": "Inicio",
  "/calificaciones": "Calificaciones",
  "/horario": "Horario",
  "/tramites": "Trámites",
  "/perfil": "Mi perfil",
  "/avisos": "Avisos",
};

export interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const alumno = useAlumnoStore((s) => s.alumno);
  const logout = useAuthStore((s) => s.logout);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const title = useMemo(() => TITLE_MAP[pathname] ?? "Portal", [pathname]);

  const iniciales = `${alumno.nombre.charAt(0)}${alumno.apellidos.charAt(0)}`.toUpperCase();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleLogout() {
    setOpen(false);
    logout();
    router.replace("/login");
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white/95 px-4 backdrop-blur supports-[backdrop-filter]:bg-white/80 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="rounded-lg p-2 text-ink hover:bg-surface-muted lg:hidden"
          onClick={onMenuClick}
          aria-label="Abrir menú"
        >
          <Menu className="h-6 w-6" />
        </button>
        <h1 className="text-lg font-semibold text-ink">{title}</h1>
      </div>

      <div className="relative" ref={ref}>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex items-center gap-2 rounded-full border border-gray-200 bg-surface py-1 pl-1 pr-2 shadow-sm transition hover:border-primary/30"
          aria-expanded={open}
          aria-haspopup="menu"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
            {iniciales}
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-ink-muted transition",
              open && "rotate-180",
            )}
          />
        </button>

        {open ? (
          <div
            className="absolute right-0 mt-2 w-52 rounded-xl border border-gray-200 bg-white py-1 shadow-card"
            role="menu"
          >
            <Link
              href="/perfil"
              className="flex items-center gap-2 px-4 py-2.5 text-sm text-ink hover:bg-wood-pale"
              onClick={() => setOpen(false)}
              role="menuitem"
            >
              <User className="h-4 w-4" />
              Ver perfil
            </Link>
            <button
              type="button"
              className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-secondary hover:bg-red-50"
              onClick={handleLogout}
              role="menuitem"
            >
              Cerrar sesión
            </button>
          </div>
        ) : null}
      </div>
    </header>
  );
}
