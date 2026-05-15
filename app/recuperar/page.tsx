"use client";

import Link from "next/link";
import { useState } from "react";
import { Loader2, MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RecoverPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    setSubmitting(false);
    setSent(true);
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-surface px-6">
      <div className="flex w-full max-w-[440px] flex-col gap-6 rounded-lg border border-outline-variant bg-surface-container-lowest p-8">
        <Link href="/login" className="text-label-md text-on-surface-variant hover:text-primary">
          ← Volver al inicio de sesión
        </Link>

        {sent ? (
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="flex size-12 items-center justify-center rounded-sm bg-success text-success-foreground">
              <MailCheck className="size-6" />
            </span>
            <h1 className="text-headline-md text-on-surface">Revisa tu correo</h1>
            <p className="text-body-md text-on-surface-variant">
              Si <span className="font-bold text-on-surface">{email}</span> está
              registrado, te enviamos un enlace para restablecer tu contraseña.
            </p>
            <Button render={<Link href="/login" />}>Volver a iniciar sesión</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <header className="flex flex-col gap-1">
              <p className="text-label-md text-primary">Recuperar acceso</p>
              <h1 className="text-headline-lg text-on-surface">
                ¿Olvidaste tu contraseña?
              </h1>
              <p className="text-body-md text-on-surface-variant">
                Te enviamos un enlace para crear una nueva.
              </p>
            </header>

            <label className="flex flex-col gap-1.5">
              <span className="text-label-md text-on-surface">Correo</span>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="tu@club.com"
                required
                className="h-11 rounded-sm border border-outline-variant bg-surface-container-lowest px-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 hover:border-outline focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring"
              />
            </label>

            <Button type="submit" size="lg" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" /> Enviando…
                </>
              ) : (
                "Enviar enlace"
              )}
            </Button>
          </form>
        )}
      </div>
    </main>
  );
}
