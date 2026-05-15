import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ShieldCheck,
  Trophy,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border bg-surface">
        <div
          className="mx-auto flex items-center justify-between px-6 py-4"
          style={{ maxWidth: "var(--container-max)" }}
        >
          <Link href="/" className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center bg-foreground text-background">
              <span className="text-label">LP</span>
            </span>
            <div>
              <p className="text-label text-muted-foreground">Liga Pro</p>
              <p className="text-sm font-bold leading-tight">
                Sistema de Gestión de Torneos
              </p>
            </div>
          </Link>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" render={<Link href="/login" />}>
              Iniciar sesión
            </Button>
            <Button size="sm" render={<Link href="/registro" />}>
              Crear cuenta
            </Button>
          </div>
        </div>
      </header>

      <FadeIn
        as="section"
        className="mx-auto px-6 py-16"
      >
        <div style={{ maxWidth: "var(--container-max)", margin: "0 auto" }}>
          <p className="text-label text-primary">Self-service · multi-deporte</p>
          <h1 className="mt-4 max-w-6xl text-display text-foreground">
            Organiza tu propio torneo, y juega en él si quieres.
          </h1>
          <p
            className="mt-6 max-w-6xl text-muted-foreground"
            style={{
              fontSize: "var(--text-body-lg)",
              lineHeight: "var(--text-body-lg--line-height)",
              fontWeight: 500,
            }}
          >
            Liga Pro es para personas que quieren armar su liga, eliminatoria o
            fase de grupos sin depender de un administrador externo. Tú creas la
            cuenta, configuras las reglas y, si te apuntas a un equipo, también
            eres capitán o jugador.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" render={<Link href="/registro" />}>
              Crear cuenta gratis
              <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="outline" render={<Link href="/jugador/unirse" />}>
              Sólo soy jugador
            </Button>
            <Button size="lg" variant="ghost" render={<Link href="/login" />}>
              Ya tengo cuenta
            </Button>
          </div>
        </div>
      </FadeIn>

      <section
        className="mx-auto px-6 pb-16"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <Stagger className="grid gap-4 md:grid-cols-3">
          <StaggerItem>
            <Feature
              icon={Trophy}
              title="Crea torneos en 4 pasos"
              body="Liga, eliminatoria o grupos + playoffs, con reglas y puntuación a tu medida."
            />
          </StaggerItem>
          <StaggerItem>
            <Feature
              icon={Users}
              title="Organizador + capitán"
              body="Una sola cuenta para gestionar la liga y a la vez capitanear tu equipo."
            />
          </StaggerItem>
          <StaggerItem>
            <Feature
              icon={CalendarDays}
              title="Fixture automático"
              body="Programa fechas, sedes y arbitraje. Confirma convocatorias por equipo."
            />
          </StaggerItem>
        </Stagger>
      </section>

      <section
        className="mx-auto px-6 pb-20"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
          <article className="relative overflow-hidden rounded-lg border border-border bg-foreground p-8 text-background">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-16 -top-16 size-[280px] rounded-full bg-primary/30 blur-3xl"
            />
            <div className="relative flex flex-col gap-3">
              <p className="text-label text-primary">¿Por dónde empiezo?</p>
              <h2 className="max-w-md text-headline-md">
                Crea tu cuenta y, en menos de 5 minutos, tu torneo está en pie.
              </h2>
              <ol className="mt-3 grid gap-3 md:grid-cols-3">
                <Step n={1} title="Cuenta">Crea tu usuario de organizador.</Step>
                <Step n={2} title="Torneo">Elige formato, reglas y fechas.</Step>
                <Step n={3} title="Equipos">Invita capitanes (puedes ser uno).</Step>
              </ol>
              <div className="mt-4">
                <Button size="lg" render={<Link href="/registro" />}>
                  Empezar
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          </article>

          <article className="flex flex-col gap-3 rounded-lg border border-border bg-surface p-6">
            <span className="flex size-10 items-center justify-center bg-primary text-primary-foreground">
              <ShieldCheck className="size-5" />
            </span>
            <p className="text-headline-sm text-foreground">Datos confiables</p>
            <p className="text-muted-foreground">
              Tablas, goleadores y sanciones siempre sincronizados. Cero
              planilla de Excel.
            </p>
            <Link
              href="/soporte"
              className="mt-auto text-button text-primary hover:underline"
            >
              Conoce más →
            </Link>
          </article>
        </div>
      </section>
    </main>
  );
}

function Feature({
  icon: Icon,
  title,
  body,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
}) {
  return (
    <article className="rounded-lg border border-border bg-surface p-6">
      <span className="flex size-10 items-center justify-center bg-primary text-primary-foreground">
        <Icon className="size-5" />
      </span>
      <p className="mt-4 text-headline-sm text-foreground">{title}</p>
      <p className="mt-2 text-muted-foreground">{body}</p>
    </article>
  );
}

function Step({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex flex-col gap-1 rounded-sm border border-background/20 bg-background/5 p-3">
      <span className="flex size-7 items-center justify-center rounded-sm bg-primary text-primary-foreground text-button">
        {n}
      </span>
      <span className="text-button text-background">{title}</span>
      <span className="text-xs text-background/70">{children}</span>
    </li>
  );
}
