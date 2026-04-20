import type { ClaseHorario } from "@/types";

export const DIAS: ClaseHorario["dia"][] = [
  "lunes",
  "martes",
  "miercoles",
  "jueves",
  "viernes",
];

export const DIA_LABEL: Record<ClaseHorario["dia"], string> = {
  lunes: "Lunes",
  martes: "Martes",
  miercoles: "Miércoles",
  jueves: "Jueves",
  viernes: "Viernes",
};

/** Bloques de 7:00 a 15:00 (hora de inicio de cada periodo) */
export const BLOQUES_HORA: string[] = [
  "07:00",
  "08:00",
  "09:00",
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
];

const PASTEL = [
  "bg-rose-100/90 text-rose-950 border-rose-200",
  "bg-amber-100/90 text-amber-950 border-amber-200",
  "bg-emerald-100/90 text-emerald-950 border-emerald-200",
  "bg-sky-100/90 text-sky-950 border-sky-200",
  "bg-violet-100/90 text-violet-950 border-violet-200",
  "bg-orange-100/90 text-orange-950 border-orange-200",
  "bg-teal-100/90 text-teal-950 border-teal-200",
  "bg-fuchsia-100/90 text-fuchsia-950 border-fuchsia-200",
];

export function colorIndexForMateria(materia: string): number {
  let h = 0;
  for (let i = 0; i < materia.length; i++) {
    h = (h + materia.charCodeAt(i) * (i + 1)) % PASTEL.length;
  }
  return h;
}

export function claseColorClass(materia: string): string {
  return PASTEL[colorIndexForMateria(materia)] ?? PASTEL[0];
}

export function buildGrid(
  clases: ClaseHorario[],
): Map<string, ClaseHorario> {
  const map = new Map<string, ClaseHorario>();
  for (const c of clases) {
    map.set(`${c.dia}-${c.horaInicio}`, c);
  }
  return map;
}
