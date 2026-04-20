"use client";

import { useState } from "react";
import { FileStack, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { formatFechaEs } from "@/lib/utils";
import type { Tramite } from "@/types";
import { useAlumnoStore } from "@/store/alumnoStore";

const SOLICITUDES: { tipo: string; descripcion: string }[] = [
  {
    tipo: "Constancia de estudios",
    descripcion: "Documento oficial de inscripción vigente.",
  },
  {
    tipo: "Credencial estudiantil",
    descripcion: "Reposición o primera emisión de credencial.",
  },
  {
    tipo: "Historial académico",
    descripcion: "Constancia de materias cursadas y calificaciones.",
  },
  {
    tipo: "Certificado de calificaciones",
    descripcion: "Certificado parcial o final de calificaciones.",
  },
  {
    tipo: "Baja temporal",
    descripcion: "Solicitud de baja temporal por motivos justificados.",
  },
];

function estatusBadge(e: Tramite["estatus"]) {
  if (e === "pendiente")
    return <Badge variant="warning">Pendiente</Badge>;
  if (e === "en_proceso")
    return <Badge variant="info">En proceso</Badge>;
  return <Badge variant="success">Listo</Badge>;
}

function nuevoFolio(): string {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `TR-2026-${n}`;
}

export default function TramitesPage() {
  const tramites = useAlumnoStore((s) => s.tramites);
  const cancelarTramite = useAlumnoStore((s) => s.cancelarTramite);
  const agregarTramite = useAlumnoStore((s) => s.agregarTramite);

  const [modalTipo, setModalTipo] = useState<string | null>(null);
  const [modalDesc, setModalDesc] = useState<string>("");

  function abrirModal(tipo: string, descripcion: string) {
    setModalTipo(tipo);
    setModalDesc(descripcion);
  }

  function confirmar() {
    if (!modalTipo) return;
    const id =
      typeof crypto !== "undefined" && crypto.randomUUID
        ? crypto.randomUUID()
        : `t-${Date.now()}`;
    const hoy = new Date().toISOString().slice(0, 10);
    const nuevo: Tramite = {
      id,
      folio: nuevoFolio(),
      tipo: modalTipo,
      fecha: hoy,
      estatus: "pendiente",
      descripcion: modalDesc,
    };
    agregarTramite(nuevo);
    setModalTipo(null);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <h2 className="text-xl font-bold text-ink">Trámites</h2>
        <p className="text-sm text-ink-muted">
          Solicita documentos y da seguimiento a tus trámites escolares.
        </p>
      </div>

      <section>
        <h3 className="mb-4 flex items-center gap-2 text-lg font-semibold text-ink">
          <FileStack className="h-5 w-5 text-primary" />
          Solicitar trámite
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SOLICITUDES.map((s) => (
            <button
              key={s.tipo}
              type="button"
              onClick={() => abrirModal(s.tipo, s.descripcion)}
              className="rounded-xl border border-gray-200 bg-white p-4 text-left shadow-soft transition hover:border-primary/40 hover:shadow-card"
            >
              <p className="font-semibold text-ink">{s.tipo}</p>
              <p className="mt-1 text-sm text-ink-muted">{s.descripcion}</p>
              <p className="mt-3 text-xs font-medium text-primary">
                Seleccionar →
              </p>
            </button>
          ))}
        </div>
      </section>

      <section>
        <h3 className="mb-4 text-lg font-semibold text-ink">Mis trámites</h3>
        <Card className="overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-gray-50 text-ink-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Folio</th>
                  <th className="px-4 py-3 font-semibold">Tipo</th>
                  <th className="px-4 py-3 font-semibold">Fecha</th>
                  <th className="px-4 py-3 font-semibold">Estatus</th>
                  <th className="px-4 py-3 font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {tramites.map((t) => (
                  <tr key={t.id}>
                    <td className="px-4 py-3 font-mono text-xs text-ink">
                      {t.folio}
                    </td>
                    <td className="px-4 py-3 font-medium text-ink">{t.tipo}</td>
                    <td className="px-4 py-3 text-ink-muted">
                      {formatFechaEs(t.fecha)}
                    </td>
                    <td className="px-4 py-3">{estatusBadge(t.estatus)}</td>
                    <td className="px-4 py-3">
                      {t.estatus === "pendiente" ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-secondary text-secondary hover:bg-red-50"
                          onClick={() => cancelarTramite(t.id)}
                        >
                          Cancelar
                        </Button>
                      ) : (
                        <span className="text-xs text-ink-muted">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </section>

      {modalTipo ? (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <button
            type="button"
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            aria-label="Cerrar"
            onClick={() => setModalTipo(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            className="relative w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-card"
          >
            <button
              type="button"
              className="absolute right-4 top-4 rounded-lg p-1 text-ink-muted hover:bg-gray-100 hover:text-ink"
              onClick={() => setModalTipo(null)}
              aria-label="Cerrar diálogo"
            >
              <X className="h-5 w-5" />
            </button>
            <h4 className="pr-8 text-lg font-semibold text-ink">
              Confirmar solicitud
            </h4>
            <p className="mt-2 text-sm text-ink-muted">
              ¿Deseas enviar la solicitud de{" "}
              <span className="font-semibold text-ink">{modalTipo}</span>?
            </p>
            <p className="mt-3 text-xs text-ink-muted">{modalDesc}</p>
            <div className="mt-6 flex flex-wrap gap-2 justify-end">
              <Button variant="outline" onClick={() => setModalTipo(null)}>
                Volver
              </Button>
              <Button onClick={confirmar}>Confirmar</Button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
