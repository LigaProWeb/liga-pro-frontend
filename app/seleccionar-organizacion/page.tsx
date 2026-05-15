import Link from "next/link";
import { ChevronRight, Plus, ShieldCheck, Trophy, Users } from "lucide-react";

export const metadata = {
  title: "Elige tu organización · Liga Pro",
};

type Organization = {
  id: string;
  name: string;
  role: "Admin" | "Capitán";
  sport: string;
  tournaments: number;
  teams: number;
  lastActivity: string;
  initials: string;
  accent: "primary" | "neutral" | "tertiary";
};

const organizations: Organization[] = [
  {
    id: "front-office",
    name: "Front Office League",
    role: "Admin",
    sport: "Fútbol 11",
    tournaments: 4,
    teams: 32,
    lastActivity: "Hoy",
    initials: "FO",
    accent: "primary",
  },
  {
    id: "city-cup",
    name: "City Cup Veteranos",
    role: "Admin",
    sport: "Fútbol 7",
    tournaments: 2,
    teams: 14,
    lastActivity: "Hace 2 días",
    initials: "CC",
    accent: "neutral",
  },
  {
    id: "atletico-fc",
    name: "Atlético FC",
    role: "Capitán",
    sport: "Fútbol 11",
    tournaments: 1,
    teams: 1,
    lastActivity: "Ayer",
    initials: "AT",
    accent: "tertiary",
  },
];

const accentMap = {
  primary: "bg-primary text-primary-foreground",
  neutral: "bg-foreground text-background",
  tertiary: "bg-tertiary text-on-tertiary",
} as const;

export default function SelectOrganizationPage() {
  return (
    <main className="min-h-screen bg-surface-container-low">
      <div
        className="mx-auto flex min-h-screen flex-col px-6 py-12 md:px-10 lg:px-16"
        style={{ maxWidth: "var(--container-max)" }}
      >
        {/* Header */}
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-sm bg-foreground text-background">
              <span className="text-label-md">LP</span>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-label-md text-on-surface-variant">Liga Pro</span>
              <span className="text-headline-sm text-on-surface">Sistema de Gestión</span>
            </div>
          </div>
          <Link
            href="/login"
            className="text-button text-on-surface-variant hover:text-primary"
          >
            Cerrar sesión
          </Link>
        </header>

        {/* Hero */}
        <section className="mt-16 max-w-6xl">
          <p className="text-label-md text-primary">Paso 1 de 2</p>
          <h1 className="mt-4 max-w-6xl text-display-lg text-on-surface">
            Elige tu organización.
          </h1>
          <p className="mt-4 max-w-6xl text-body-lg text-on-surface-variant">
            Cada organización tiene sus propios torneos, equipos y miembros.
            Selecciona una para continuar al panel.
          </p>
        </section>

        {/* Grid de orgs */}
        <section className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {organizations.map((org) => {
            const dest =
              org.role === "Admin" ? "/admin/dashboard" : "/capitan/dashboard";
            return (
              <Link
                key={org.id}
                href={dest}
                className="group relative flex flex-col gap-5 rounded-lg border border-outline-variant bg-surface-container-lowest p-6 transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-[0_8px_24px_-12px_rgba(38,24,18,0.18)]"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex size-14 items-center justify-center rounded-sm text-headline-md ${accentMap[org.accent]}`}
                  >
                    {org.initials}
                  </div>
                  <span
                    className={`rounded-sm border px-2 py-1 text-label-md ${
                      org.role === "Admin"
                        ? "border-primary/40 bg-primary-fixed text-on-primary-fixed-variant"
                        : "border-outline-variant bg-surface-container text-on-surface-variant"
                    }`}
                  >
                    {org.role}
                  </span>
                </div>

                <div className="flex flex-col gap-1">
                  <h2 className="text-headline-sm text-on-surface">{org.name}</h2>
                  <p className="text-body-md text-on-surface-variant">{org.sport}</p>
                </div>

                <dl className="grid grid-cols-2 gap-3 border-t border-outline-variant pt-4">
                  <div className="flex flex-col gap-1">
                    <dt className="text-label-md text-on-surface-variant">Torneos</dt>
                    <dd className="text-headline-sm text-on-surface">{org.tournaments}</dd>
                  </div>
                  <div className="flex flex-col gap-1">
                    <dt className="text-label-md text-on-surface-variant">Equipos</dt>
                    <dd className="text-headline-sm text-on-surface">{org.teams}</dd>
                  </div>
                </dl>

                <footer className="flex items-center justify-between">
                  <span className="text-xs text-on-surface-variant">
                    Última actividad · {org.lastActivity}
                  </span>
                  <span className="flex size-8 items-center justify-center rounded-sm text-on-surface-variant transition-all group-hover:bg-primary group-hover:text-primary-foreground">
                    <ChevronRight className="size-4" />
                  </span>
                </footer>
              </Link>
            );
          })}

          {/* Crear nueva org */}
          <Link
            href="/organizacion/nueva"
            className="group flex flex-col items-center justify-center gap-3 rounded-lg border-2 border-dashed border-outline-variant bg-transparent p-6 text-center text-on-surface-variant transition-all hover:border-primary hover:bg-primary-fixed/30 hover:text-on-surface"
          >
            <span className="flex size-14 items-center justify-center rounded-sm border-2 border-current">
              <Plus className="size-6" />
            </span>
            <span className="text-headline-sm">Crear organización</span>
            <span className="text-body-md">
              Para gestionar tu propia liga o club.
            </span>
          </Link>
        </section>

        {/* Footer hints */}
        <section className="mt-auto grid grid-cols-1 gap-4 pt-16 md:grid-cols-3">
          <Hint icon={Trophy} title="Multi-formato">
            Liga, eliminatoria o grupos + playoffs en una misma organización.
          </Hint>
          <Hint icon={Users} title="Roles claros">
            Como admin gestionas todo. Como capitán solo ves lo de tu equipo.
          </Hint>
          <Hint icon={ShieldCheck} title="Datos aislados">
            Cada organización es un espacio independiente y seguro.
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
