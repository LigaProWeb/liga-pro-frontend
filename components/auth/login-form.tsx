"use client";

import Link from "next/link";
import { useState } from "react";
import { Eye, EyeOff, Loader2, ShieldCheck, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<Record<"email" | "password", string>>;

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [topError, setTopError] = useState<string | null>(null);

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!email.trim()) next.email = "Ingresa tu correo.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Correo inválido.";
    if (!password) next.password = "Ingresa tu contraseña.";
    else if (password.length < 6)
      next.password = "Mínimo 6 caracteres.";
    return next;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    setTopError(null);
    if (Object.keys(next).length > 0) return;
    setSubmitting(true);
    // Stub: el backend reemplazará esta llamada.
    await new Promise((r) => setTimeout(r, 800));
    setSubmitting(false);
    setTopError("Backend pendiente — esta pantalla está en modo demo.");
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex w-full max-w-[420px] flex-col gap-6"
    >
      <header className="flex flex-col gap-2">
        <p className="text-label-md text-primary-container">Acceso</p>
        <h1 className="text-headline-lg text-on-surface">Inicia sesión</h1>
        <p className="text-body-md text-on-surface-variant">
          Administra torneos, equipos y partidos desde un solo lugar.
        </p>
      </header>

      {topError ? (
        <div
          role="alert"
          className="rounded-sm border border-error/40 bg-error-container px-3 py-2 text-body-md text-on-error-container"
        >
          {topError}
        </div>
      ) : null}

      <div className="flex flex-col gap-4">
        <Field
          id="email"
          label="Correo electrónico"
          type="email"
          autoComplete="email"
          placeholder="tu@club.com"
          value={email}
          onChange={(v) => {
            setEmail(v);
            if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
          }}
          error={errors.email}
        />

        <PasswordField
          value={password}
          show={showPassword}
          onToggle={() => setShowPassword((s) => !s)}
          onChange={(v) => {
            setPassword(v);
            if (errors.password)
              setErrors((p) => ({ ...p, password: undefined }));
          }}
          error={errors.password}
        />
      </div>

      <div className="flex items-center justify-between">
        <label className="inline-flex cursor-pointer items-center gap-2 text-body-md text-on-surface-variant select-none">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => setRemember(e.target.checked)}
            className="size-4 rounded-sm border border-outline accent-primary focus-visible:outline-2 focus-visible:outline-ring"
          />
          Recordarme
        </label>
        <Link
          href="/recuperar"
          className="text-button text-primary hover:underline"
        >
          ¿Olvidaste tu contraseña?
        </Link>
      </div>

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Ingresando…
          </>
        ) : (
          "Iniciar sesión"
        )}
      </Button>

      <p className="text-center text-body-md text-on-surface-variant">
        ¿Aún no tienes cuenta?{" "}
        <Link href="/registro" className="font-bold text-primary hover:underline">
          Crear cuenta
        </Link>
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  type,
  value,
  onChange,
  error,
  autoComplete,
  placeholder,
}: {
  id: string;
  label: string;
  type: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label-md text-on-surface">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "h-11 w-full rounded-sm border bg-surface-container-lowest px-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors",
          "focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring",
          error
            ? "border-error focus-visible:border-error focus-visible:outline-error"
            : "border-outline-variant hover:border-outline"
        )}
      />
      {error ? (
        <span id={`${id}-error`} className="text-xs font-medium text-error">
          {error}
        </span>
      ) : null}
    </div>
  );
}

function PasswordField({
  value,
  onChange,
  show,
  onToggle,
  error,
}: {
  value: string;
  onChange: (v: string) => void;
  show: boolean;
  onToggle: () => void;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor="password" className="text-label-md text-on-surface">
        Contraseña
      </label>
      <div className="relative">
        <input
          id="password"
          name="password"
          type={show ? "text" : "password"}
          autoComplete="current-password"
          placeholder="••••••••"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? "password-error" : undefined}
          className={cn(
            "h-11 w-full rounded-sm border bg-surface-container-lowest pl-3 pr-10 text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors",
            "focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring",
            error
              ? "border-error focus-visible:border-error focus-visible:outline-error"
              : "border-outline-variant hover:border-outline"
          )}
        />
        <button
          type="button"
          onClick={onToggle}
          aria-label={show ? "Ocultar contraseña" : "Mostrar contraseña"}
          aria-pressed={show}
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-1 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
        >
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {error ? (
        <span id="password-error" className="text-xs font-medium text-error">
          {error}
        </span>
      ) : null}
    </div>
  );
}

export function BrandHighlights() {
  const items = [
    {
      icon: Trophy,
      title: "Múltiples formatos",
      body: "Liga todos contra todos, eliminatorias y fase de grupos en un mismo torneo.",
    },
    {
      icon: Users,
      title: "Roles definidos",
      body: "Admin gestiona el calendario; el capitán administra su plantel.",
    },
    {
      icon: ShieldCheck,
      title: "Datos confiables",
      body: "Tablas, goleadores y sanciones siempre sincronizados.",
    },
  ];

  return (
    <ul className="flex flex-col gap-6">
      {items.map(({ icon: Icon, title, body }) => (
        <li key={title} className="flex items-start gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground">
            <Icon className="size-5" />
          </span>
          <div className="flex flex-col gap-1">
            <p className="text-headline-sm text-inverse-on-surface">{title}</p>
            <p className="text-body-md text-inverse-on-surface/70">{body}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
