"use client";

import {
  BookOpen,
  Calendar,
  ClipboardList,
  Moon,
  Sun,
  Sunrise,
  TrendingUp,
} from "lucide-react";
import { AvisosRecientes } from "@/components/dashboard/AvisosRecientes";
import { CalificacionesResumen } from "@/components/dashboard/CalificacionesResumen";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { calcularPromedioGeneral, getSaludoHora } from "@/lib/utils";
import { useAlumnoStore } from "@/store/alumnoStore";

export default function DashboardPage() {
  const alumno = useAlumnoStore((s) => s.alumno);
  const materias = useAlumnoStore((s) => s.materias);
  const tramites = useAlumnoStore((s) => s.tramites);
  const avisos = useAlumnoStore((s) => s.avisos);

  const promedio = calcularPromedioGeneral(materias);
  const pendientes = tramites.filter((t) => t.estatus === "pendiente").length;

  const avisosOrdenados = [...avisos].sort(
    (a, b) => new Date(b.fecha).getTime() - new Date(a.fecha).getTime(),
  );
  const avisosRecientes = avisosOrdenados.slice(0, 3);
  const califResumen = materias.slice(0, 4);

  const saludo = getSaludoHora();
  const IconHora =
    saludo === "mañana" ? Sunrise : saludo === "tarde" ? Sun : Moon;

  const promedioColor =
    promedio >= 7
      ? "text-emerald-600"
      : promedio >= 6
        ? "text-amber-600"
        : "text-red-600";

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-wood-pale text-primary">
          <IconHora className="h-7 w-7" aria-hidden />
        </div>
        <div>
          <h2 className="text-xl font-bold text-ink sm:text-2xl">
            Bienvenido, {alumno.nombre}
          </h2>
          <p className="text-sm text-ink-muted">
            {alumno.plantel} · {alumno.carrera}
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Promedio general"
          value={promedio.toFixed(1)}
          subtitle="Según materias cursadas"
          icon={TrendingUp}
          valueClassName={promedioColor}
          iconClassName="bg-emerald-50 text-emerald-700"
        />
        <StatsCard
          title="Materias inscritas"
          value={String(materias.length)}
          icon={BookOpen}
        />
        <StatsCard
          title="Trámites pendientes"
          value={String(pendientes)}
          icon={ClipboardList}
        />
        <StatsCard
          title="Próximo examen"
          value="Química (P3)"
          subtitle="24 de abril · Lab-1"
          icon={Calendar}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <AvisosRecientes avisos={avisosRecientes} />
        <CalificacionesResumen materias={califResumen} />
      </div>
    </div>
  );
}
