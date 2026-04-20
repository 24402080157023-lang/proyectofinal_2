"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { calcularPromedioGeneral, cn } from "@/lib/utils";
import type { Materia } from "@/types";
import { useAlumnoStore } from "@/store/alumnoStore";

type TabKey = "todos" | "p1" | "p2" | "p3";

function fmt(n: number | null): string {
  if (n === null) return "—";
  return n.toFixed(1);
}

function estatusBadge(e: Materia["estatus"]) {
  const v =
    e === "aprobado" ? "success" : e === "reprobado" ? "warning" : "neutral";
  const label =
    e === "aprobado" ? "Aprobado" : e === "reprobado" ? "Reprobado" : "En curso";
  return <Badge variant={v}>{label}</Badge>;
}

export default function CalificacionesPage() {
  const materias = useAlumnoStore((s) => s.materias);
  const [tab, setTab] = useState<TabKey>("todos");

  const promedioGeneral = calcularPromedioGeneral(materias);
  const aprobadas = materias.filter((m) => m.estatus === "aprobado").length;
  const reprobadas = materias.filter((m) => m.estatus === "reprobado").length;

  const parcialPromedio = useMemo(() => {
    function avg(get: (m: Materia) => number | null): number {
      const vals = materias.map(get).filter((x): x is number => x !== null);
      if (vals.length === 0) return 0;
      return Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
    }
    return {
      p1: avg((m) => m.parcial1),
      p2: avg((m) => m.parcial2),
      p3: avg((m) => m.parcial3),
    };
  }, [materias]);

  const tabs: { id: TabKey; label: string }[] = [
    { id: "todos", label: "Todos" },
    { id: "p1", label: "1er Parcial" },
    { id: "p2", label: "2do Parcial" },
    { id: "p3", label: "3er Parcial" },
  ];

  const colHighlight = (key: "p1" | "p2" | "p3") =>
    tab === "todos" || tab === key;

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink">Calificaciones</h2>
        <p className="text-sm text-ink-muted">
          Consulta tus parciales y promedios por materia.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <p className="text-sm text-ink-muted">Total materias</p>
          <p className="mt-1 text-2xl font-bold text-ink">{materias.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-ink-muted">Aprobadas</p>
          <p className="mt-1 text-2xl font-bold text-emerald-700">{aprobadas}</p>
        </Card>
        <Card>
          <p className="text-sm text-ink-muted">Reprobadas</p>
          <p className="mt-1 text-2xl font-bold text-secondary">{reprobadas}</p>
        </Card>
        <Card>
          <p className="text-sm text-ink-muted">Promedio general</p>
          <p className="mt-1 text-2xl font-bold text-primary">
            {promedioGeneral.toFixed(1)}
          </p>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              tab === t.id
                ? "bg-[#0A0A0A] text-white"
                : "bg-white text-ink-muted ring-1 ring-gray-200 hover:bg-wood-pale",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-gray-50 text-ink-muted">
              <tr>
                <th className="px-4 py-3 font-semibold">Materia</th>
                <th className="px-4 py-3 font-semibold">Docente</th>
                <th
                  className={cn(
                    "px-4 py-3 font-semibold transition-colors",
                    colHighlight("p1") && "bg-wood-pale/80 text-primary-dark",
                  )}
                >
                  P1
                </th>
                <th
                  className={cn(
                    "px-4 py-3 font-semibold transition-colors",
                    colHighlight("p2") && "bg-wood-pale/80 text-primary-dark",
                  )}
                >
                  P2
                </th>
                <th
                  className={cn(
                    "px-4 py-3 font-semibold transition-colors",
                    colHighlight("p3") && "bg-wood-pale/80 text-primary-dark",
                  )}
                >
                  P3
                </th>
                <th className="px-4 py-3 font-semibold">Promedio</th>
                <th className="px-4 py-3 font-semibold">Estatus</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {materias.map((m) => (
                <tr key={m.id} className="hover:bg-gray-50/80">
                  <td className="px-4 py-3 font-medium text-ink">{m.nombre}</td>
                  <td className="px-4 py-3 text-ink-muted">{m.docente}</td>
                  <td
                    className={cn(
                      "px-4 py-3",
                      colHighlight("p1") && "bg-wood-pale/40",
                    )}
                  >
                    {fmt(m.parcial1)}
                  </td>
                  <td
                    className={cn(
                      "px-4 py-3",
                      colHighlight("p2") && "bg-wood-pale/40",
                    )}
                  >
                    {fmt(m.parcial2)}
                  </td>
                  <td
                    className={cn(
                      "px-4 py-3",
                      colHighlight("p3") && "bg-wood-pale/40",
                    )}
                  >
                    {fmt(m.parcial3)}
                  </td>
                  <td className="px-4 py-3 font-semibold text-ink">
                    {fmt(m.promedio)}
                  </td>
                  <td className="px-4 py-3">{estatusBadge(m.estatus)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-primary/30 bg-wood-pale/50">
                <td
                  colSpan={2}
                  className="px-4 py-3 font-semibold text-primary-dark"
                >
                  Promedios del grupo (parciales)
                </td>
                <td
                  className={cn(
                    "px-4 py-3 font-bold text-primary-dark",
                    colHighlight("p1") && "bg-primary/10",
                  )}
                >
                  {parcialPromedio.p1.toFixed(1)}
                </td>
                <td
                  className={cn(
                    "px-4 py-3 font-bold text-primary-dark",
                    colHighlight("p2") && "bg-primary/10",
                  )}
                >
                  {parcialPromedio.p2.toFixed(1)}
                </td>
                <td
                  className={cn(
                    "px-4 py-3 font-bold text-primary-dark",
                    colHighlight("p3") && "bg-primary/10",
                  )}
                >
                  {parcialPromedio.p3.toFixed(1)}
                </td>
                <td className="px-4 py-3 text-lg font-bold text-primary">
                  {promedioGeneral.toFixed(1)}
                </td>
                <td className="px-4 py-3 text-xs font-medium text-ink-muted">
                  General
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </Card>
    </div>
  );
}
