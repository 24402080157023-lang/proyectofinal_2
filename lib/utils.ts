import type { Materia } from "@/types";

export function cn(...classes: Array<string | false | undefined | null>): string {
  return classes.filter(Boolean).join(" ");
}

export function formatFechaEs(isoDate: string): string {
  const d = new Date(isoDate);
  return new Intl.DateTimeFormat("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function formatFechaCorta(isoDate: string): string {
  const d = new Date(isoDate);
  return new Intl.DateTimeFormat("es-MX", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(d);
}

export function calcularPromedioGeneral(materias: Materia[]): number {
  const conPromedio = materias.filter((m) => m.promedio !== null);
  if (conPromedio.length === 0) return 0;
  const suma = conPromedio.reduce((acc, m) => acc + (m.promedio ?? 0), 0);
  return Math.round((suma / conPromedio.length) * 10) / 10;
}

export function getSaludoHora(): "mañana" | "tarde" | "noche" {
  const h = new Date().getHours();
  if (h < 12) return "mañana";
  if (h < 19) return "tarde";
  return "noche";
}
