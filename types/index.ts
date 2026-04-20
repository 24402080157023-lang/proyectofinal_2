export interface Alumno {
  id: string;
  matricula: string;
  nombre: string;
  apellidos: string;
  plantel: string;
  semestre: number;
  turno: "matutino" | "vespertino";
  carrera: string;
  foto?: string;
  curp: string;
  fechaNacimiento: string;
  correoInstitucional: string;
}

export interface Materia {
  id: string;
  nombre: string;
  docente: string;
  parcial1: number | null;
  parcial2: number | null;
  parcial3: number | null;
  promedio: number | null;
  estatus: "aprobado" | "en_curso" | "reprobado";
}

export interface ClaseHorario {
  materia: string;
  docente: string;
  aula: string;
  horaInicio: string;
  horaFin: string;
  dia: "lunes" | "martes" | "miercoles" | "jueves" | "viernes";
}

export interface Tramite {
  id: string;
  folio: string;
  tipo: string;
  fecha: string;
  estatus: "pendiente" | "en_proceso" | "listo";
  descripcion: string;
}

export interface Aviso {
  id: string;
  titulo: string;
  contenido: string;
  fecha: string;
  categoria: "urgente" | "informativo" | "evento";
}
