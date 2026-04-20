"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { BookOpen } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { useAuthStore } from "@/store/authStore";
import { useAuthHydration } from "@/hooks/useStoreHydration";

interface LoginFormValues {
  matricula: string;
  password: string;
}

export default function LoginPage() {
  const router = useRouter();
  const hydrated = useAuthHydration();
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const login = useAuthStore((s) => s.login);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    defaultValues: { matricula: "", password: "" },
  });

  useEffect(() => {
    if (!hydrated) return;
    if (isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [hydrated, isAuthenticated, router]);

  async function onSubmit(values: LoginFormValues) {
    setFormError(null);
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 400));
    const ok = login(values.matricula, values.password);
    setSubmitting(false);
    if (ok) {
      router.replace("/dashboard");
    } else {
      setFormError("Matrícula o contraseña incorrectas.");
    }
  }

  if (!hydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-[#0A0A0A] via-[#1F1410] to-secondary/90">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-white border-t-transparent" />
      </div>
    );
  }

  if (isAuthenticated) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-[#0A0A0A] via-[#2D1F18] to-[#8B2E1F] px-4 py-12">
      <div className="mb-8 flex flex-col items-center text-center text-white">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 ring-2 ring-primary/60 backdrop-blur">
          <BookOpen className="h-9 w-9" aria-hidden />
        </div>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          CeCyTe Portal Estudiantil
        </h1>
        <p className="mt-2 max-w-md text-sm text-gray-300">
          Colegio de Estudios Científicos y Tecnológicos del Estado de Baja
          California
        </p>
      </div>

      <Card className="w-full max-w-md border-0 shadow-card" padding="lg">
        <h2 className="mb-6 text-center text-lg font-semibold text-ink">
          Iniciar sesión
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Matrícula"
            inputMode="numeric"
            autoComplete="username"
            error={errors.matricula?.message}
            {...register("matricula", {
              required: "La matrícula es obligatoria",
              pattern: {
                value: /^\d+$/,
                message: "Solo se permiten números",
              },
            })}
          />
          <Input
            label="Contraseña"
            type="password"
            autoComplete="current-password"
            error={errors.password?.message}
            {...register("password", {
              required: "La contraseña es obligatoria",
              minLength: {
                value: 6,
                message: "Mínimo 6 caracteres",
              },
            })}
          />

          {formError ? (
            <p className="text-center text-sm text-secondary" role="alert">
              {formError}
            </p>
          ) : null}

          <Button
            type="submit"
            className="w-full"
            isLoading={submitting}
            disabled={submitting}
          >
            Iniciar sesión
          </Button>
        </form>
        <p className="mt-6 text-center text-xs text-ink-muted">
          ¿Problemas para entrar?{" "}
          <Link
            href="/"
            className="font-medium text-primary hover:underline"
          >
            Volver al inicio
          </Link>
        </p>
      </Card>
    </div>
  );
}
