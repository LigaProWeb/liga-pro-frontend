"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type FieldErrors = Partial<
  Record<"name" | "email" | "password" | "confirm" | "tos", string>
>;

export function RegisterForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [tos, setTos] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = "Ingresa tu nombre.";
    if (!email.trim()) next.email = "Ingresa tu correo.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      next.email = "Correo inválido.";
    if (!password) next.password = "Crea una contraseña.";
    else if (password.length < 6) next.password = "Mínimo 6 caracteres.";
    if (!confirm) next.confirm = "Repite tu contraseña.";
    else if (confirm !== password) next.confirm = "Las contraseñas no coinciden.";
    if (!tos) next.tos = "Debes aceptar los términos.";
    return next;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 500));
    router.push("/seleccionar-organizacion");
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="flex w-full max-w-[480px] flex-col gap-6"
    >
      <header className="flex flex-col gap-2">
        <p className="text-label-md text-primary-container">Crear cuenta</p>
        <h1 className="text-headline-lg text-on-surface">
          Empieza a organizar tu torneo.
        </h1>
        <p className="text-body-md text-on-surface-variant">
          Una sola cuenta para organizar, capitanear y jugar.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Field
          id="name"
          label="Nombre completo"
          value={name}
          onChange={(v) => {
            setName(v);
            if (errors.name) setErrors((p) => ({ ...p, name: undefined }));
          }}
          error={errors.name}
          autoComplete="name"
          placeholder="Mauricio Medina"
        />
        <Field
          id="email"
          label="Correo"
          type="email"
          value={email}
          onChange={(v) => {
            setEmail(v);
            if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
          }}
          error={errors.email}
          autoComplete="email"
          placeholder="tu@club.com"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <PasswordField
          id="password"
          label="Contraseña"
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
        <PasswordField
          id="confirm"
          label="Repite contraseña"
          value={confirm}
          show={showPassword}
          onToggle={() => setShowPassword((s) => !s)}
          onChange={(v) => {
            setConfirm(v);
            if (errors.confirm)
              setErrors((p) => ({ ...p, confirm: undefined }));
          }}
          error={errors.confirm}
        />
      </div>

      <label className="flex items-start gap-2 text-body-md text-on-surface-variant">
        <input
          type="checkbox"
          checked={tos}
          onChange={(e) => {
            setTos(e.target.checked);
            if (errors.tos) setErrors((p) => ({ ...p, tos: undefined }));
          }}
          className="mt-0.5 size-4 rounded-sm border border-outline accent-primary"
        />
        <span>
          Acepto los{" "}
          <Link href="/soporte" className="font-bold text-primary hover:underline">
            términos y la política de privacidad
          </Link>
          .
          {errors.tos && (
            <span className="ml-1 text-xs font-medium text-error">{errors.tos}</span>
          )}
        </span>
      </label>

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 className="size-4 animate-spin" /> Creando cuenta…
          </>
        ) : (
          "Crear mi cuenta de organizador"
        )}
      </Button>

      <p className="text-center text-body-md text-on-surface-variant">
        ¿Ya tienes cuenta?{" "}
        <Link href="/login" className="font-bold text-primary hover:underline">
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}

function Field({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  autoComplete,
  placeholder,
}: {
  id: string;
  label: string;
  type?: string;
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
        className={cn(
          "h-11 w-full rounded-sm border bg-surface-container-lowest px-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors",
          "focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring",
          error
            ? "border-error focus-visible:border-error focus-visible:outline-error"
            : "border-outline-variant hover:border-outline"
        )}
      />
      {error && (
        <span className="text-xs font-medium text-error">{error}</span>
      )}
    </div>
  );
}

function PasswordField({
  id,
  label,
  value,
  onChange,
  show,
  onToggle,
  error,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  show: boolean;
  onToggle: () => void;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-label-md text-on-surface">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          name={id}
          type={show ? "text" : "password"}
          placeholder="••••••••"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!!error}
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
          className="absolute right-2 top-1/2 -translate-y-1/2 rounded-sm p-1 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
        >
          {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
      {error && (
        <span className="text-xs font-medium text-error">{error}</span>
      )}
    </div>
  );
}
