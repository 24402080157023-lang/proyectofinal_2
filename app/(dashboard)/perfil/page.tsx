"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { formatFechaEs } from "@/lib/utils";
import { useAlumnoStore } from "@/store/alumnoStore";

interface PasswordForm {
  actual: string;
  nueva: string;
  confirmar: string;
}

export default function PerfilPage() {
  const alumno = useAlumnoStore((s) => s.alumno);
  const [saved, setSaved] = useState(false);

  const iniciales =
    `${alumno.nombre.charAt(0)}${alumno.apellidos.charAt(0)}`.toUpperCase();

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<PasswordForm>({
    defaultValues: { actual: "", nueva: "", confirmar: "" },
  });

  const nueva = watch("nueva");

  function onSubmitPassword(_data: PasswordForm) {
    setSaved(true);
    reset();
    window.setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h2 className="text-xl font-bold text-ink">Mi perfil</h2>
        <p className="text-sm text-ink-muted">
          Datos de contacto y seguridad de tu cuenta.
        </p>
      </div>

      <Card className="flex flex-col gap-6 sm:flex-row sm:items-center">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-primary text-2xl font-bold text-white shadow-soft">
          {iniciales}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-ink">
            {alumno.nombre} {alumno.apellidos}
          </h3>
          <p className="text-sm text-ink-muted">
            {alumno.carrera} · {alumno.plantel}
          </p>
        </div>
      </Card>

      <Card>
        <h3 className="mb-4 text-lg font-semibold text-ink">
          Datos personales
        </h3>
        <dl className="grid gap-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              Nombre completo
            </dt>
            <dd className="mt-1 text-sm text-ink">
              {alumno.nombre} {alumno.apellidos}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              Matrícula
            </dt>
            <dd className="mt-1 text-sm font-mono text-ink">{alumno.matricula}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              CURP
            </dt>
            <dd className="mt-1 text-sm font-mono text-ink">{alumno.curp}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              Fecha de nacimiento
            </dt>
            <dd className="mt-1 text-sm text-ink">
              {formatFechaEs(alumno.fechaNacimiento)}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              Plantel
            </dt>
            <dd className="mt-1 text-sm text-ink">{alumno.plantel}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              Semestre
            </dt>
            <dd className="mt-1 text-sm text-ink">{alumno.semestre}°</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              Turno
            </dt>
            <dd className="mt-1 text-sm capitalize text-ink">{alumno.turno}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              Carrera
            </dt>
            <dd className="mt-1 text-sm text-ink">{alumno.carrera}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-xs font-medium uppercase tracking-wide text-ink-muted">
              Correo institucional
            </dt>
            <dd className="mt-1 text-sm text-primary">{alumno.correoInstitucional}</dd>
          </div>
        </dl>
      </Card>

      <Card>
        <h3 className="mb-4 text-lg font-semibold text-ink">
          Cambiar contraseña
        </h3>
        <form
          onSubmit={handleSubmit(onSubmitPassword)}
          className="max-w-lg space-y-4"
        >
          <Input
            label="Contraseña actual"
            type="password"
            autoComplete="current-password"
            error={errors.actual?.message}
            {...register("actual", { required: "Campo obligatorio" })}
          />
          <Input
            label="Nueva contraseña"
            type="password"
            autoComplete="new-password"
            error={errors.nueva?.message}
            {...register("nueva", {
              required: "Campo obligatorio",
              minLength: {
                value: 8,
                message: "Mínimo 8 caracteres",
              },
            })}
          />
          <Input
            label="Confirmar nueva contraseña"
            type="password"
            autoComplete="new-password"
            error={errors.confirmar?.message}
            {...register("confirmar", {
              required: "Campo obligatorio",
              validate: (v) =>
                v === nueva || "Las contraseñas no coinciden",
            })}
          />

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit" disabled={saved}>
              Guardar cambios
            </Button>
            {saved ? (
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-600">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 animate-in zoom-in duration-300">
                  <Check className="h-4 w-4" aria-hidden />
                </span>
                Contraseña actualizada
              </span>
            ) : null}
          </div>
        </form>
      </Card>
    </div>
  );
}
