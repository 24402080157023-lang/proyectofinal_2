import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Aviso } from "@/types";
import { Badge } from "@/components/ui/Badge";
import { Card, CardHeader } from "@/components/ui/Card";
import { formatFechaCorta } from "@/lib/utils";

export interface AvisosRecientesProps {
  avisos: Aviso[];
}

function categoriaVariant(
  c: Aviso["categoria"],
): "danger" | "info" | "success" {
  if (c === "urgente") return "danger";
  if (c === "informativo") return "info";
  return "success";
}

function categoriaLabel(c: Aviso["categoria"]): string {
  const map: Record<Aviso["categoria"], string> = {
    urgente: "Urgente",
    informativo: "Informativo",
    evento: "Evento",
  };
  return map[c];
}

export function AvisosRecientes({ avisos }: AvisosRecientesProps) {
  return (
    <Card>
      <CardHeader
        title="Avisos recientes"
        subtitle="Últimas publicaciones del plantel"
        action={
          <Link
            href="/avisos"
            className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
          >
            Ver todos
            <ChevronRight className="h-4 w-4" />
          </Link>
        }
      />
      <ul className="divide-y divide-gray-100">
        {avisos.map((a) => (
          <li key={a.id} className="flex flex-wrap items-start gap-2 py-3 first:pt-0 last:pb-0">
            <Badge variant={categoriaVariant(a.categoria)}>
              {categoriaLabel(a.categoria)}
            </Badge>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-ink">{a.titulo}</p>
              <p className="mt-0.5 text-xs text-ink-muted">
                {formatFechaCorta(a.fecha)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}
