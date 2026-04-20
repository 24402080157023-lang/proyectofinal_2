"use client";

import { useMemo, useState } from "react";
import { ChevronDown } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { cn, formatFechaEs } from "@/lib/utils";
import type { Aviso } from "@/types";
import { useAlumnoStore } from "@/store/alumnoStore";

type Filtro = "todos" | Aviso["categoria"];

function resumenTexto(texto: string): string {
  const lineas = texto.split(/\n/).join(" ").trim();
  return lineas.length > 160 ? `${lineas.slice(0, 160)}…` : lineas;
}

function categoriaBadge(c: Aviso["categoria"]) {
  const map: Record<
    Aviso["categoria"],
    { label: string; variant: "danger" | "info" | "success" }
  > = {
    urgente: { label: "Urgente", variant: "danger" },
    informativo: { label: "Informativo", variant: "info" },
    evento: { label: "Evento", variant: "success" },
  };
  const x = map[c];
  return <Badge variant={x.variant}>{x.label}</Badge>;
}

export default function AvisosPage() {
  const avisos = useAlumnoStore((s) => s.avisos);
  const [filtro, setFiltro] = useState<Filtro>("todos");
  const [abierto, setAbierto] = useState<Record<string, boolean>>({});

  const filtrados = useMemo(() => {
    const lista =
      filtro === "todos"
        ? avisos
        : avisos.filter((a) => a.categoria === filtro);
    return [...lista].sort(
      (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime(),
    );
  }, [avisos, filtro]);

  const filtros: { id: Filtro; label: string }[] = [
    { id: "todos", label: "Todos" },
    { id: "urgente", label: "Urgente" },
    { id: "informativo", label: "Informativo" },
    { id: "evento", label: "Evento" },
  ];

  function toggle(id: string) {
    setAbierto((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink">Avisos</h2>
        <p className="text-sm text-ink-muted">
          Comunicados oficiales del plantel y coordinación.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {filtros.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setFiltro(f.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              filtro === f.id
                ? "bg-[#0A0A0A] text-white"
                : "bg-white text-ink-muted ring-1 ring-gray-200 hover:bg-wood-pale",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <ul className="space-y-4">
        {filtrados.map((a) => {
          const open = abierto[a.id] ?? false;
          return (
            <li key={a.id}>
              <Card className="transition hover:shadow-card">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  {categoriaBadge(a.categoria)}
                  <time
                    className="text-xs text-ink-muted"
                    dateTime={a.fecha}
                  >
                    {formatFechaEs(a.fecha)}
                  </time>
                </div>
                <h3 className="mt-3 text-base font-bold text-ink">{a.titulo}</h3>
                <p
                  className={cn(
                    "mt-2 text-sm text-ink-muted",
                    !open && "line-clamp-2",
                  )}
                >
                  {open ? a.contenido : resumenTexto(a.contenido)}
                </p>
                <button
                  type="button"
                  onClick={() => toggle(a.id)}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  aria-expanded={open}
                >
                  {open ? "Ver menos" : "Ver más"}
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 transition-transform",
                      open && "rotate-180",
                    )}
                  />
                </button>
              </Card>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
