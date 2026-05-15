import Link from "next/link";
import { BrandHighlights } from "@/components/auth/login-form";
import { RegisterForm } from "@/components/auth/register-form";

export const metadata = {
  title: "Crear cuenta · Liga Pro",
  description:
    "Crea tu cuenta de organizador para armar tu propio torneo multi-deporte.",
};

export default function RegisterPage() {
  return (
    <main className="grid min-h-screen grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-inverse-surface p-10 text-inverse-on-surface lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 -top-32 size-[420px] rounded-full bg-primary/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -right-24 size-[360px] rounded-full bg-primary/15 blur-3xl"
        />

        <Link href="/" className="relative flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-sm bg-primary text-primary-foreground">
            <span className="text-label-md">LP</span>
          </span>
          <div className="flex flex-col leading-tight">
            <span className="text-label-md text-inverse-on-surface/70">
              Liga Pro
            </span>
            <span className="text-headline-sm">Sistema de Gestión</span>
          </div>
        </Link>

        <div className="relative flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <p className="text-label-md text-primary-fixed-dim">
              Cuenta organizador · self-service
            </p>
            <h2 className="text-display-lg max-w-6xl text-inverse-on-surface">
              Tu torneo, listo en minutos.
            </h2>
          </div>
          <BrandHighlights />
        </div>

        <p className="relative text-body-md text-inverse-on-surface/60">
          © {new Date().getFullYear()} Liga Pro. Todos los derechos reservados.
        </p>
      </aside>

      <section className="flex flex-col bg-surface px-6 py-10 md:px-12 lg:px-16">
        <div className="mb-10 flex items-center justify-between lg:hidden">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-sm bg-foreground text-background">
              <span className="text-label-md">LP</span>
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-label-md text-on-surface-variant">
                Liga Pro
              </span>
              <span className="text-headline-sm text-on-surface">
                Sistema de Gestión
              </span>
            </div>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <RegisterForm />
        </div>

        <footer className="mt-10 flex flex-col items-center gap-2 text-center text-body-md text-on-surface-variant md:flex-row md:justify-between md:gap-0 md:text-left">
          <span>
            ¿Problemas?{" "}
            <Link href="/soporte" className="font-bold text-primary hover:underline">
              Contacta soporte
            </Link>
          </span>
          <span className="text-xs uppercase tracking-wide">
            v0.1 · Pro-Athletic Performance
          </span>
        </footer>
      </section>
    </main>
  );
}
