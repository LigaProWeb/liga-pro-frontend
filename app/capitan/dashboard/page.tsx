import Link from "next/link";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Gavel,
  MapPin,
  Trophy,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Stagger, StaggerItem } from "@/components/motion/fade-in";

export const metadata = { title: "Dashboard Capitán · Liga Pro" };

type Next = {
  rival: string;
  date: string;
  time: string;
  venue: string;
  tournament: string;
  matchday: string;
};

const nextMatch: Next = {
  rival: "Real San Juan",
  date: "Mar 13 may",
  time: "18:30",
  venue: "Cancha 1 (Sintética)",
  tournament: "Liga Mayor Apertura",
  matchday: "Fecha 8",
};

const recentResults = [
  { date: "06 may", home: "Atlético FC", away: "Los Pumas", score: "3 – 1", win: true },
  { date: "29 abr", home: "Club Central", away: "Atlético FC", score: "0 – 2", win: true },
  { date: "22 abr", home: "Atlético FC", away: "Sporting Juvenil", score: "1 – 1", win: false },
];

const callupCandidates = [
  { name: "Juan Pérez", role: "Delantero", status: "Disponible" },
  { name: "Luis Ramos", role: "Mediocampista", status: "Disponible" },
  { name: "Felipe Vega", role: "Defensa", status: "Disponible" },
  { name: "Andrés Castro", role: "Arquero", status: "Disponible" },
  { name: "Diego Lara", role: "Defensa", status: "Lesionado" },
  { name: "Roberto Silva", role: "Mediocampista", status: "Sancionado" },
];

const tasks = [
  { id: 1, title: "Confirmar convocatoria para fecha 8", due: "Antes del 12 may, 22:00", urgent: true },
  { id: 2, title: "Subir nuevo escudo del equipo", due: "Sin fecha límite", urgent: false },
  { id: 3, title: "Actualizar dorsales del plantel", due: "Antes del 20 may", urgent: false },
];

export default function CaptainDashboardPage() {
  return (
    <>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label-md text-primary">Hola, Miguel 👋</p>
          <h1 className="text-display-lg text-on-surface">Atlético FC</h1>
          <p className="mt-1 text-body-md text-on-surface-variant">
            22 jugadores · Líder de Liga Mayor Apertura con 22 pts.
          </p>
        </div>
        <Button size="lg" render={<a href="/capitan/plantel" />}>
          <Users className="size-4" />
          Ir al plantel
        </Button>
      </header>

      {/* KPIs */}
      <Stagger className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <StaggerItem><KPI label="Posición" value="1°" sub="+ Líder" accent="primary" /></StaggerItem>
        <StaggerItem><KPI label="Puntos" value="22" sub="7G · 1E · 0D" /></StaggerItem>
        <StaggerItem><KPI label="Diferencia de goles" value="+15" sub="22 GF · 7 GC" accent="success" /></StaggerItem>
        <StaggerItem><KPI label="Próximo partido" value="Mar 13" sub="vs Real San Juan" /></StaggerItem>
      </Stagger>

      {/* Próximo partido + Resultados */}
      <section className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Próximo partido — hero card */}
        <article className="relative overflow-hidden rounded-lg border border-outline-variant bg-inverse-surface p-6 text-inverse-on-surface lg:col-span-8">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 size-[260px] rounded-full bg-primary/25 blur-3xl"
          />
          <div className="relative flex flex-col gap-6">
            <header className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-sm border border-primary/40 bg-primary-fixed-dim/30 px-2 py-0.5 text-label-md text-primary-fixed-dim">
                  {nextMatch.matchday}
                </span>
                <span className="text-label-md text-inverse-on-surface/70">
                  {nextMatch.tournament}
                </span>
              </div>
              <span className="text-label-md text-inverse-on-surface/70">
                {nextMatch.date} · {nextMatch.time}
              </span>
            </header>

            <div className="flex items-center justify-between gap-6">
              <TeamBadge name="Atlético FC" initials="AT" highlighted />
              <div className="flex flex-col items-center gap-1">
                <span className="text-label-md text-inverse-on-surface/70">vs</span>
                <span className="rounded-sm border border-inverse-on-surface/30 px-3 py-1 text-button text-inverse-on-surface">
                  Local
                </span>
              </div>
              <TeamBadge name={nextMatch.rival} initials="RS" />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-inverse-on-surface/15 pt-4">
              <div className="flex items-center gap-2 text-body-md text-inverse-on-surface/80">
                <MapPin className="size-4" />
                {nextMatch.venue}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" className="!border-inverse-on-surface !text-inverse-on-surface hover:!bg-inverse-on-surface hover:!text-inverse-surface">
                  Ver rival
                </Button>
                <Button render={<Link href="/capitan/partidos/m-001" />}>
                  <CheckCircle2 className="size-4" />
                  Confirmar convocatoria
                </Button>
              </div>
            </div>
          </div>
        </article>

        {/* Resultados recientes */}
        <article className="flex flex-col rounded-lg border border-outline-variant bg-surface-container-lowest lg:col-span-4">
          <header className="flex items-center justify-between border-b border-outline-variant p-4">
            <h2 className="text-headline-sm text-on-surface">Últimos resultados</h2>
            <Trophy className="size-4 text-primary" />
          </header>
          <ul className="flex-1 divide-y divide-outline-variant/60">
            {recentResults.map((r) => (
              <li
                key={r.date}
                className="flex items-center justify-between gap-2 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="text-label-md text-on-surface-variant">{r.date}</p>
                  <p className="truncate text-body-md text-on-surface">
                    <span className="font-bold">{r.home}</span>{" "}
                    <span className="text-on-surface-variant">vs</span>{" "}
                    <span className="font-bold">{r.away}</span>
                  </p>
                </div>
                <span
                  className={`rounded-sm px-2 py-0.5 font-mono text-button ${
                    r.win
                      ? "bg-success text-success-foreground"
                      : "bg-warning text-warning-foreground"
                  }`}
                >
                  {r.score}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </section>

      {/* Convocatoria + tareas */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <article className="rounded-lg border border-outline-variant bg-surface-container-lowest lg:col-span-7">
          <header className="flex items-center justify-between border-b border-outline-variant p-4">
            <div>
              <h2 className="text-headline-sm text-on-surface">Disponibilidad para fecha 8</h2>
              <p className="text-body-md text-on-surface-variant">
                Confirma jugadores antes del partido.
              </p>
            </div>
            <Button variant="outline" size="sm">
              Ver plantel
              <ChevronRight className="size-4" />
            </Button>
          </header>
          <ul className="divide-y divide-outline-variant/60">
            {callupCandidates.map((p) => (
              <li
                key={p.name}
                className="flex items-center justify-between px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-sm bg-surface-container-high text-on-surface text-label-md">
                    {p.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </span>
                  <div>
                    <p className="text-body-md font-bold text-on-surface">{p.name}</p>
                    <p className="text-xs text-on-surface-variant">{p.role}</p>
                  </div>
                </div>
                <span
                  className={`rounded-sm border px-2 py-0.5 text-label-md ${
                    p.status === "Disponible"
                      ? "border-success/40 bg-success/10 text-success"
                      : p.status === "Lesionado"
                      ? "border-warning/40 bg-warning/10 text-warning"
                      : "border-error/40 bg-error-container text-on-error-container"
                  }`}
                >
                  {p.status}
                </span>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-lg border border-outline-variant bg-surface-container-lowest lg:col-span-5">
          <header className="flex items-center justify-between border-b border-outline-variant p-4">
            <h2 className="text-headline-sm text-on-surface">Pendientes</h2>
            <Gavel className="size-4 text-on-surface-variant" />
          </header>
          <ul className="divide-y divide-outline-variant/60">
            {tasks.map((task) => (
              <li
                key={task.id}
                className="flex items-start gap-3 px-4 py-3"
              >
                <span
                  className={`mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-sm ${
                    task.urgent
                      ? "bg-error-container text-on-error-container"
                      : "bg-surface-container-high text-on-surface-variant"
                  }`}
                >
                  {task.urgent ? (
                    <AlertTriangle className="size-4" />
                  ) : (
                    <Calendar className="size-4" />
                  )}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-body-md font-bold text-on-surface">
                    {task.title}
                  </p>
                  <p className="text-xs text-on-surface-variant">{task.due}</p>
                </div>
                <button
                  type="button"
                  className="self-center text-button text-primary transition-colors hover:underline"
                >
                  Resolver
                </button>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </>
  );
}

function KPI({
  label,
  value,
  sub,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  accent?: "primary" | "success";
}) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
      <p className="text-label-md text-on-surface-variant">{label}</p>
      <p
        className={`mt-1 text-display-lg ${
          accent === "primary"
            ? "text-primary"
            : accent === "success"
            ? "text-success"
            : "text-on-surface"
        }`}
      >
        {value}
      </p>
      <p className="text-xs text-on-surface-variant">{sub}</p>
    </div>
  );
}

function TeamBadge({
  name,
  initials,
  highlighted,
}: {
  name: string;
  initials: string;
  highlighted?: boolean;
}) {
  return (
    <div className="flex flex-1 flex-col items-center gap-2">
      <span
        className={`flex size-14 items-center justify-center rounded-sm text-headline-md ${
          highlighted
            ? "bg-primary text-primary-foreground"
            : "bg-inverse-on-surface text-inverse-surface"
        }`}
      >
        {initials}
      </span>
      <span className="text-button text-inverse-on-surface">{name}</span>
    </div>
  );
}
