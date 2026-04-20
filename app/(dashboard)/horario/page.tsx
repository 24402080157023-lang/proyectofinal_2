"use client";

import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import {
  BLOQUES_HORA,
  DIA_LABEL,
  DIAS,
  buildGrid,
  claseColorClass,
} from "@/lib/horarioUtils";
import type { ClaseHorario } from "@/types";
import { useAlumnoStore } from "@/store/alumnoStore";

function Celda({ c }: { c: ClaseHorario }) {
  return (
    <div
      className={`rounded-lg border p-2 text-xs shadow-sm ${claseColorClass(c.materia)}`}
    >
      <p className="font-bold leading-tight">{c.materia}</p>
      <p className="mt-1 text-[11px] opacity-90">{c.docente}</p>
      <Badge variant="neutral" className="mt-1.5 text-[10px]">
        {c.aula}
      </Badge>
    </div>
  );
}

export default function HorarioPage() {
  const lista = useAlumnoStore((s) => s.horario);
  const [diaMobile, setDiaMobile] = useState<ClaseHorario["dia"]>("lunes");

  const grid = useMemo(() => buildGrid(lista), [lista]);

  const clasesDelDia = useMemo(
    () => lista.filter((c) => c.dia === diaMobile),
    [lista, diaMobile],
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h2 className="text-xl font-bold text-ink">Horario de clases</h2>
        <p className="text-sm text-ink-muted">
          Lunes a viernes · 7:00 a 15:00 hrs
        </p>
      </div>

      <div className="lg:hidden">
        <label className="mb-2 block text-sm font-medium text-ink">
          Día de la semana
        </label>
        <select
          value={diaMobile}
          onChange={(e) =>
            setDiaMobile(e.target.value as ClaseHorario["dia"])
          }
          className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2.5 text-sm text-ink shadow-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        >
          {DIAS.map((d) => (
            <option key={d} value={d}>
              {DIA_LABEL[d]}
            </option>
          ))}
        </select>
        <Card className="mt-4 space-y-3">
          {clasesDelDia.length === 0 ? (
            <p className="text-sm text-ink-muted">Sin clases este día.</p>
          ) : (
            clasesDelDia
              .slice()
              .sort((a, b) => a.horaInicio.localeCompare(b.horaInicio))
              .map((c) => (
                <div
                  key={`${c.materia}-${c.horaInicio}`}
                  className="flex flex-col gap-2 border-b border-gray-100 pb-3 last:border-0 last:pb-0"
                >
                  <p className="text-xs font-medium text-ink-muted">
                    {c.horaInicio} – {c.horaFin}
                  </p>
                  <Celda c={c} />
                </div>
              ))
          )}
        </Card>
      </div>

      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full min-w-[900px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="border border-gray-200 bg-gray-100 px-2 py-2 text-left text-xs font-semibold text-ink">
                Hora
              </th>
              {DIAS.map((d) => (
                <th
                  key={d}
                  className="border border-gray-200 bg-gray-100 px-2 py-2 text-center text-xs font-semibold text-ink"
                >
                  {DIA_LABEL[d]}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BLOQUES_HORA.map((bloque) => (
              <tr key={bloque}>
                <td className="border border-gray-200 bg-white px-2 py-2 text-xs font-medium text-ink-muted whitespace-nowrap">
                  {bloque} –{" "}
                  {String(Number.parseInt(bloque.slice(0, 2), 10) + 1).padStart(
                    2,
                    "0",
                  )}
                  :00
                </td>
                {DIAS.map((d) => {
                  const c = grid.get(`${d}-${bloque}`);
                  return (
                    <td
                      key={`${d}-${bloque}`}
                      className="border border-gray-200 bg-surface align-top p-1.5 min-w-[140px]"
                    >
                      {c ? <Celda c={c} /> : null}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
