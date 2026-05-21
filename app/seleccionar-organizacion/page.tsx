import Link from "next/link";
import {
  ChevronRight,
  Plus,
  ShieldCheck,
  Trophy,
  UserRound,
  Users,
} from "lucide-react";
import { FadeIn, Stagger, StaggerItem } from "@/components/motion/fade-in";

export const metadata = {
  title: "Elige tu contexto · Liga Pro",
};

type Context = {
  id: string;
  name: string;
  role: "Organizador" | "Capitán / jugador";
  sport: string;
  detail: string;
  meta: string;
  initials: string;
  href: string;
  accent: "primary" | "neutral" | "tertiary";
};

const contexts: Context[] = [
  {
    id: "front-office",
    name: "Front Office League",
    role: "Organizador",
    sport: "Fútbol 11",
    detail: "4 torneos · 32 equipos",
    meta: "Última actividad · Hoy",
    initials: "FO",
    href: "/admin/dashboard",
    accent: "primary",
  },
  {
    id: "city-cup",
    name: "City Cup Veteranos",
    role: "Organizador",
    sport: "Fútbol 7",
    detail: "2 torneos · 14 equipos",
    meta: "Última actividad · Hace 2 días",
    initials: "CC",
    href: "/admin/dashboard",
    accent: "neutral",
  },
  {
    id: "atletico-fc",
    name: "Atlético FC",
    role: "Capitán / jugador",
    sport: "Fútbol 11",
    detail: "22 jugadores · Líder en Liga Mayor",
    meta: "Próx. partido · 13 may",
    initials: "AT",
    href: "/capitan/dashboard",
    accent: "tertiary",
  },
];

const accentMap = {
  primary: "bg-primary text-primary-foreground",
  neutral: "bg-foreground text-background",
  tertiary: "bg-tertiary text-on-tertiary",
} as const;

const roleStyles: Record<Context["role"], string> = {
  Organizador: "border-primary/40 bg-primary-fixed text-on-primary-fixed-variant",
  "Capitán / jugador":
    "border-outline-variant bg-surface-container text-on-surface-variant",
};

export default function SelectOrganizationPage() {
  return (
    <main className="min-h-screen bg-surface-container-low">
      <div
        className="mx-auto flex min-h-screen flex-col px-6 py-12 md:px-10 lg:px-16"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <header className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-sm bg-foreground text-background">
              <span className="text-label-md">LP</span>
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-label-md text-on-surface-variant">Liga Pro</span>
              <span className="text-headline-sm text-on-surface">
                Sistema de Gestión
              </span>
            </div>
          </Link>
          <Link
            href="/login"
            className="text-button text-on-surface-variant hover:text-primary"
          >
            Cerrar sesión
          </Link>
        </header>

        <FadeIn as="section" className="mt-16 max-w-6xl">
          <p className="text-label-md text-primary">Hola, Mauricio 👋</p>
          <h1 className="mt-4 max-w-6xl text-display-lg text-on-surface">
            ¿Cómo quieres entrar hoy?
          </h1>
          <p className="mt-4 max-w-6xl text-body-lg text-on-surface-variant">
            Puedes organizar tus torneos y, en paralelo, jugar como capitán de
            tu equipo. Elige el contexto y entra.
          </p>
        </FadeIn>

        <Stagger className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {contexts.map((c) => (
            <StaggerItem key={c.id}>
              <Link
                href={c.href}
                className="group relative flex h-full flex-col gap-5 rounded-lg border border-outline-variant bg-surface-container-lowest p-6 transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-[0_8px_24px_-12px_rgba(38,24,18,0.18)]"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex size-14 items-center justify-center rounded-sm text-headline-md ${accentMap[c.accent]}`}
                  >
                    {c.initials}
                  </div>
                  <span
                    className={`rounded-sm border px-2 py-1 text-label-md ${roleStyles[c.role]}`}
                  >
                    {c.role}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <h2 className="text-headline-sm text-on-surface">{c.name}</h2>
                  <p className="text-body-md text-on-surface-variant">{c.sport}</p>
                </div>

                <p className="text-body-md text-on-surface">{c.detail}</p>

                <footer className="mt-auto flex items-center justify-between border-t border-outline-variant pt-4">
                  <span className="text-xs text-on-surface-variant">{c.meta}</span>
                  <span className="flex size-8 items-center justify-center rounded-sm text-on-surface-variant transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                    <ChevronRight className="size-4" />
                  </span>
                </footer>
              </Link>
            </StaggerItem>
          ))}

          <StaggerItem>
            <Link
              href="/organizacion/nueva"
              className="group flex h-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-outline-variant bg-transparent p-6 text-center text-on-surface-variant transition-all hover:border-primary hover:bg-primary-fixed/30 hover:text-on-surface"
            >
              <span className="flex size-14 items-center justify-center rounded-sm border-2 border-current">
                <Plus className="size-6" />
              </span>
              <span className="text-headline-sm">Nueva organización</span>
              <span className="text-body-md">
                Para arrancar un torneo independiente.
              </span>
            </Link>
          </StaggerItem>

          <StaggerItem>
            <Link
              href="/jugador/unirse"
              className="group flex h-full flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-outline-variant bg-transparent p-6 text-center text-on-surface-variant transition-all hover:border-primary hover:bg-primary-fixed/30 hover:text-on-surface"
            >
              <span className="flex size-14 items-center justify-center rounded-sm border-2 border-current">
                <UserRound className="size-6" />
              </span>
              <span className="text-headline-sm">Sólo soy jugador</span>
              <span className="text-body-md">
                Únete a un equipo con código o solicitud.
              </span>
            </Link>
          </StaggerItem>
        </Stagger>

        <section className="mt-auto grid grid-cols-1 gap-4 pt-16 md:grid-cols-3">
          <Hint icon={Trophy} title="Multi-formato">
            Liga, eliminatoria o grupos + playoffs en una misma cuenta.
          </Hint>
          <Hint icon={Users} title="Dos sombreros">
            Eres el dueño y, si quieres, también el capitán que confirma su
            convocatoria.
          </Hint>
          <Hint icon={ShieldCheck} title="Datos aislados">
            Cada organización vive separada del resto. Tus reglas, tus
            jugadores.
          </Hint>
        </section>
      </div>
    </main>
  );
}

function Hint({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-primary-fixed text-on-primary-fixed-variant">
        <Icon className="size-4" />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-button text-on-surface">{title}</p>
        <p className="text-body-md text-on-surface-variant">{children}</p>
      </div>
    </div>
  );
}
