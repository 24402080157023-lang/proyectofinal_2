import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Alumno, Aviso, ClaseHorario, Materia, Tramite } from "@/types";
import {
  mockAlumno,
  mockAvisos,
  mockHorario,
  mockMaterias,
  mockTramites,
} from "@/lib/mockData";

interface AlumnoState {
  alumno: Alumno;
  materias: Materia[];
  horario: ClaseHorario[];
  tramites: Tramite[];
  avisos: Aviso[];
  cancelarTramite: (id: string) => void;
  agregarTramite: (tramite: Tramite) => void;
}

export const useAlumnoStore = create<AlumnoState>()(
  persist(
    (set) => ({
      alumno: mockAlumno,
      materias: mockMaterias,
      horario: mockHorario,
      tramites: mockTramites,
      avisos: mockAvisos,
      cancelarTramite: (id: string) =>
        set((state) => ({
          tramites: state.tramites.filter((t) => t.id !== id),
        })),
      agregarTramite: (tramite: Tramite) =>
        set((state) => ({
          tramites: [tramite, ...state.tramites],
        })),
    }),
    {
      name: "cecyte-alumno",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        tramites: state.tramites,
      }),
    },
  ),
);
