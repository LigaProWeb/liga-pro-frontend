import Link from "next/link";
import {
  CalendarDays,
  ChevronRight,
  Clock,
  Goal,
  LogOut,
  MapPin,
  Repeat,
  ShieldCheck,
  Trophy,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Mi perfil de jugador · Liga Pro" };

const nextMatches = [
  {
    id: "m-001",
    matchday: "Fecha 8",
    rival: "Real San Juan",
    date: "Mar 13 may",
    time: "18:30",
    venue: "Cancha 1 (Sintética)",
    side: "Local",
  },
  {
    id: "m-009",
    matchday: "Fecha 9",
    rival: "Deportivo Norte",
    date: "Mar 20 may",
    time: "19:45",
    venue: "Cancha Principal",
    side: "Visitante",
  },
];

const lastMatches = [
  { date: "06 may", rival: "Los Pumas", score: "3 – 1", goals: 1, played: true },
  { date: "29 abr", rival: "Club Central", score: "2 – 0", goals: 0, played: true },
  { date: "22 abr", rival: "Sporting Juvenil", score: "1 – 1", goals: 0, played: false },
];

export default function PlayerDashboardPage() {
  return (
    <main className="min-h-screen bg-surface-bright text-on-surface">
      {/* Top bar minimalista, sin sidebar admin/capitán */}
      <header className="sticky top-0 z-10 border-b border-outline/30 bg-surface">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-6">
          <Link href="/" className="text-headline-sm font-black text-on-surface">
            LIGA PRO · JUGADOR
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/seleccionar-organizacion"
              className="inline-flex items-center gap-2 rounded-sm border border-outline-variant px-3 py-2 text-button text-on-surface transition-colors hover:border-foreground"
            >
              <Repeat className="size-4" />
              Cambiar contexto
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-sm p-2 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
              aria-label="Cerrar sesión"
            >
              <LogOut className="size-4" />
            </Link>
            <span className="ml-2 flex size-9 items-center justify-center rounded-full bg-foreground text-background text-label-md">
              JP
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 py-10 md:px-8 lg:px-12">
        {/* Hero / carnet */}
        <section className="overflow-hidden rounded-lg border border-outline-variant bg-inverse-surface text-inverse-on-surface">
          <div className="relative grid grid-cols-1 gap-6 p-6 md:grid-cols-[auto_1fr_auto] md:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 size-[320px] rounded-full bg-primary/25 blur-3xl"
            />
            <div className="relative flex size-20 items-center justify-center rounded-sm bg-primary text-primary-foreground text-display-lg md:size-24">
              9
            </div>
            <div className="relative flex flex-col gap-2">
              <p className="text-label-md text-primary-fixed-dim">
                Atlético FC · Liga Mayor Apertura
              </p>
              <h1 className="text-display-lg max-w-6xl">Juan Pérez</h1>
              <p className="text-body-md text-inverse-on-surface/70">
                Delantero · 26 años · 8 PJ · 12 goles
              </p>
            </div>
            <div className="relative flex items-end gap-2">
              <Button render={<Link href="/capitan/partidos/m-001" />}>
                Ver próximo partido
              </Button>
            </div>
          </div>
        </section>

        {/* KPIs personales */}
        <section className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <KPI label="Goles" value="12" sub="máximo goleador" icon={Goal} accent="primary" />
          <KPI label="Partidos jugados" value="8" sub="de 8 disputados" icon={Trophy} />
          <KPI label="Amarillas" value="2" sub="riesgo bajo" icon={ShieldCheck} />
          <KPI label="Próximo partido" value="Mar 13" sub="vs Real San Juan" icon={CalendarDays} />
        </section>

        {/* Dos columnas: próximos + historial */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <article className="rounded-lg border border-outline-variant bg-surface-container-lowest">
            <header className="flex items-center justify-between border-b border-outline-variant p-4">
              <h2 className="text-headline-sm text-on-surface">Mis próximos partidos</h2>
              <Link
                href="/capitan/calendario"
                className="text-button text-primary hover:underline"
              >
                Ver calendario
              </Link>
            </header>
            <ul className="divide-y divide-outline-variant/60">
              {nextMatches.map((m) => (
                <li key={m.id} className="flex flex-wrap items-center gap-4 px-4 py-3">
                  <div className="flex w-20 flex-col rounded-sm bg-foreground px-3 py-1 text-center text-background">
                    <span className="text-label-md uppercase">
                      {m.date.split(" ")[0]}
                    </span>
                    <span className="text-headline-sm">
                      {m.date.split(" ")[1]}
                    </span>
                    <span className="text-label-md uppercase">
                      {m.date.split(" ")[2]}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-label-md text-primary">{m.matchday}</p>
                    <p className="truncate text-headline-sm text-on-surface">
                      {m.side === "Local" ? "vs " : "@ "}
                      {m.rival}
                    </p>
                    <p className="flex flex-wrap items-center gap-3 text-xs text-on-surface-variant">
                      <span className="flex items-center gap-1">
                        <Clock className="size-3.5" />
                        {m.time}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="size-3.5" />
                        {m.venue}
                      </span>
                    </p>
                  </div>
                  <Link
                    href={`/capitan/partidos/${m.id}`}
                    className="inline-flex items-center gap-1 text-button text-primary hover:underline"
                  >
                    Detalle
                    <ChevronRight className="size-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-lg border border-outline-variant bg-surface-container-lowest">
            <header className="flex items-center justify-between border-b border-outline-variant p-4">
              <h2 className="text-headline-sm text-on-surface">Historial reciente</h2>
              <Trophy className="size-4 text-primary" />
            </header>
            <ul className="divide-y divide-outline-variant/60">
              {lastMatches.map((m) => (
                <li
                  key={m.date}
                  className="flex items-center justify-between gap-3 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-label-md text-on-surface-variant">{m.date}</p>
                    <p className="truncate text-body-md text-on-surface">
                      vs <span className="font-bold">{m.rival}</span>
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      {m.played ? "Jugué" : "No convocado"}
                      {m.goals > 0 ? ` · ⚽ ${m.goals}` : ""}
                    </p>
                  </div>
                  <span className="rounded-sm bg-foreground px-2 py-0.5 font-mono text-button text-background">
                    {m.score}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </section>

        {/* Mi perfil */}
        <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-6">
          <header className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-outline-variant pb-3">
            <div className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                <UserRound className="size-5" />
              </span>
              <div>
                <h2 className="text-headline-sm text-on-surface">Mi perfil</h2>
                <p className="text-xs text-on-surface-variant">
                  Estos datos los ve tu capitán y el organizador.
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Editar
            </Button>
          </header>
          <dl className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Info label="Nombre" value="Juan Pérez" />
            <Info label="Posición" value="Delantero" />
            <Info label="Dorsal" value="9" />
            <Info label="Edad" value="26" />
            <Info label="Equipo" value="Atlético FC" />
            <Info label="Torneo" value="Liga Mayor Apertura" />
            <Info label="Capitán" value="Miguel Torres" />
            <Info label="Estado" value="Disponible" accent="success" />
          </dl>
        </section>
      </div>
    </main>
  );
}

function KPI({
  label,
  value,
  sub,
  icon: Icon,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: "primary";
}) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
      <div className="mb-2 flex items-center gap-2 text-label-md text-on-surface-variant">
        <Icon className="size-4" />
        {label}
      </div>
      <p
        className={
          "text-display-lg leading-none " +
          (accent === "primary" ? "text-primary" : "text-on-surface")
        }
      >
        {value}
      </p>
      <p className="text-xs text-on-surface-variant">{sub}</p>
    </div>
  );
}

function Info({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "success";
}) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="text-label-md text-on-surface-variant">{label}</dt>
      <dd
        className={
          "text-button " + (accent === "success" ? "text-success" : "text-on-surface")
        }
      >
        {value}
      </dd>
    </div>
  );
}
