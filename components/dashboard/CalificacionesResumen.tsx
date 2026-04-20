import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Materia } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader } from "@/components/ui/Card";

export interface CalificacionesResumenProps {
  materias: Materia[];
}

function estatusVariant(
  e: Materia["estatus"],
): "success" | "warning" | "neutral" {
  if (e === "aprobado") return "success";
  if (e === "reprobado") return "warning";
  return "neutral";
}

function estatusLabel(e: Materia["estatus"]): string {
  const map: Record<Materia["estatus"], string> = {
    aprobado: "Aprobado",
    en_curso: "En curso",
    reprobado: "Reprobado",
  };
  return map[e];
}

function fmt(n: number | null): string {
  if (n === null) return "—";
  return n.toFixed(1);
}

export function CalificacionesResumen({
  materias,
}: CalificacionesResumenProps) {
  return (
    <Card>
      <CardHeader
        title="Calificaciones"
        subtitle="Resumen de tus materias"
        action={
          <Link
            href="/calificaciones"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Ver completo
            <ChevronRight className="h-4 w-4" />
          </Link>
        }
      />
      <div className="overflow-x-auto">
        <table className="w-full min-w-[480px] text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 text-ink-muted">
              <th className="pb-2 font-medium">Materia</th>
              <th className="pb-2 font-medium">Promedio</th>
              <th className="pb-2 font-medium">Estatus</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {materias.map((m) => (
              <tr key={m.id}>
                <td className="py-2.5 font-medium text-ink">{m.nombre}</td>
                <td className="py-2.5 text-ink">{fmt(m.promedio)}</td>
                <td className="py-2.5">
                  <Badge variant={estatusVariant(m.estatus)}>
                    {estatusLabel(m.estatus)}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
