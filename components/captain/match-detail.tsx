"use client";

import { useMemo, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  History,
  Info,
  MapPin,
  Phone,
  Save,
  Shield,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PlayerStatus = "available" | "injured" | "suspended";

type Player = {
  id: string;
  name: string;
  number: number;
  role: string;
  status: PlayerStatus;
  defaultCalled: boolean;
  starter: boolean;
};

const initialRoster: Player[] = [
  { id: "p1", name: "Andrés Castro", number: 1, role: "Arquero", status: "available", defaultCalled: true, starter: true },
  { id: "p2", name: "Felipe Vega", number: 4, role: "Defensa", status: "available", defaultCalled: true, starter: true },
  { id: "p3", name: "Diego Lara", number: 5, role: "Defensa", status: "injured", defaultCalled: false, starter: false },
  { id: "p4", name: "Sergio Núñez", number: 6, role: "Defensa", status: "available", defaultCalled: true, starter: true },
  { id: "p5", name: "Iván Bravo", number: 3, role: "Defensa", status: "available", defaultCalled: true, starter: true },
  { id: "p6", name: "Luis Ramos", number: 8, role: "Mediocampista", status: "available", defaultCalled: true, starter: true },
  { id: "p7", name: "Roberto Silva", number: 10, role: "Mediocampista", status: "suspended", defaultCalled: false, starter: false },
  { id: "p8", name: "Mateo Reyes", number: 14, role: "Mediocampista", status: "available", defaultCalled: true, starter: true },
  { id: "p9", name: "Jorge Pinto", number: 17, role: "Mediocampista", status: "available", defaultCalled: true, starter: false },
  { id: "p10", name: "Juan Pérez", number: 9, role: "Delantero", status: "available", defaultCalled: true, starter: true },
  { id: "p11", name: "Marco Salinas", number: 11, role: "Delantero", status: "available", defaultCalled: true, starter: true },
  { id: "p12", name: "Tomás Aguirre", number: 7, role: "Delantero", status: "available", defaultCalled: true, starter: false },
  { id: "p13", name: "Pablo Mora", number: 13, role: "Defensa", status: "available", defaultCalled: true, starter: false },
  { id: "p14", name: "Hugo Vidal", number: 22, role: "Arquero", status: "available", defaultCalled: true, starter: false },
  { id: "p15", name: "Camilo Rojas", number: 16, role: "Mediocampista", status: "available", defaultCalled: false, starter: false },
];

const rivalForm: ("W" | "D" | "L")[] = ["W", "W", "L", "W", "D"];

type H2HResult = "win" | "draw" | "loss";
const headToHead: {
  date: string;
  home: string;
  away: string;
  score: string;
  result: H2HResult;
}[] = [
  { date: "10 nov 2025", home: "Atlético FC", away: "Real San Juan", score: "2 – 1", result: "win" },
  { date: "22 ago 2025", home: "Real San Juan", away: "Atlético FC", score: "1 – 1", result: "draw" },
  { date: "04 abr 2025", home: "Atlético FC", away: "Real San Juan", score: "3 – 2", result: "win" },
];

const reminders = [
  { id: 1, label: "Llevar carnet de jugador firmado por capitán." },
  { id: 2, label: "5 cambios permitidos en 3 ventanas + entretiempo." },
  { id: 3, label: "Citación 60 min antes del inicio." },
  { id: 4, label: "Acumulación: 2 amarillas = 1 fecha de suspensión." },
];

const statusMeta: Record<
  PlayerStatus,
  { label: string; className: string }
> = {
  available: {
    label: "Disponible",
    className: "border-success/40 bg-success/10 text-success",
  },
  injured: {
    label: "Lesionado",
    className: "border-warning/40 bg-warning/10 text-warning",
  },
  suspended: {
    label: "Sancionado",
    className: "border-error/40 bg-error-container text-on-error-container",
  },
};

export function MatchDetail() {
  const [roster, setRoster] = useState<Player[]>(initialRoster);
  const [filter, setFilter] = useState<"all" | "called" | "available">("all");

  const counts = useMemo(() => {
    const called = roster.filter((p) => p.defaultCalled).length;
    const starters = roster.filter((p) => p.starter).length;
    const unavailable = roster.filter((p) => p.status !== "available").length;
    return { called, starters, unavailable, total: roster.length };
  }, [roster]);

  const filtered = useMemo(() => {
    if (filter === "called") return roster.filter((p) => p.defaultCalled);
    if (filter === "available") return roster.filter((p) => p.status === "available");
    return roster;
  }, [roster, filter]);

  const togglePlayer = (id: string) => {
    setRoster((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              defaultCalled:
                p.status === "available" ? !p.defaultCalled : p.defaultCalled,
            }
          : p
      )
    );
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left column */}
      <div className="flex flex-col gap-6 lg:col-span-8">
        {/* Convocatoria */}
        <article className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
          <header className="flex flex-wrap items-end justify-between gap-4 border-b border-outline-variant p-5">
            <div>
              <div className="flex items-center gap-2 text-label-md text-primary">
                <ClipboardCheck className="size-4" />
                Mi convocatoria
              </div>
              <h2 className="mt-1 text-headline-md text-on-surface">
                Confirma jugadores para el partido
              </h2>
              <p className="mt-1 text-body-md text-on-surface-variant">
                Selecciona hasta 18 jugadores. Los sancionados y lesionados
                quedan bloqueados.
              </p>
            </div>
            <Button>
              <Save className="size-4" />
              Guardar convocatoria
            </Button>
          </header>

          <div className="grid grid-cols-2 gap-4 border-b border-outline-variant bg-surface-container-low/40 p-5 md:grid-cols-4">
            <CountTile label="Convocados" value={`${counts.called}`} sub={`de ${counts.total} jugadores`} accent />
            <CountTile label="Titulares" value={`${counts.starters}`} sub="máximo 11" />
            <CountTile label="Suplentes" value={`${Math.max(counts.called - counts.starters, 0)}`} sub="máximo 7" />
            <CountTile label="No disponibles" value={`${counts.unavailable}`} sub="lesión / suspensión" warn={counts.unavailable > 0} />
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 border-b border-outline-variant px-5 py-3">
            {(
              [
                { id: "all" as const, label: "Todos" },
                { id: "called" as const, label: "Convocados" },
                { id: "available" as const, label: "Solo disponibles" },
              ]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={cn(
                  "rounded-sm border px-3 py-1 text-label-md transition-colors",
                  filter === f.id
                    ? "border-foreground bg-foreground text-background"
                    : "border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:bg-surface-container-low"
                )}
              >
                {f.label}
              </button>
            ))}
            <span className="ml-auto text-label-md text-on-surface-variant">
              {filtered.length} jugadores
            </span>
          </div>

          <ul className="divide-y divide-outline-variant/60">
            {filtered.map((p) => {
              const meta = statusMeta[p.status];
              const blocked = p.status !== "available";
              return (
                <li
                  key={p.id}
                  className={cn(
                    "flex items-center gap-4 px-5 py-3 transition-colors",
                    blocked && "opacity-60"
                  )}
                >
                  <label className="flex flex-1 items-center gap-4">
                    <input
                      type="checkbox"
                      checked={p.defaultCalled}
                      disabled={blocked}
                      onChange={() => togglePlayer(p.id)}
                      className="size-5 shrink-0 cursor-pointer accent-primary disabled:cursor-not-allowed"
                    />
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-foreground font-mono text-button text-background">
                      {p.number}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-body-md font-bold text-on-surface">
                        {p.name}
                      </p>
                      <p className="text-xs text-on-surface-variant">{p.role}</p>
                    </div>
                  </label>

                  {p.starter && p.status === "available" && p.defaultCalled && (
                    <span className="hidden rounded-sm border border-primary/40 bg-primary-fixed px-2 py-0.5 text-label-md text-on-primary-fixed-variant md:inline-block">
                      Titular
                    </span>
                  )}
                  <span
                    className={cn(
                      "rounded-sm border px-2 py-0.5 text-label-md",
                      meta.className
                    )}
                  >
                    {meta.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </article>

        {/* Rival */}
        <article className="rounded-lg border border-outline-variant bg-surface-container-lowest">
          <header className="flex items-center justify-between border-b border-outline-variant p-5">
            <div>
              <div className="flex items-center gap-2 text-label-md text-primary">
                <Shield className="size-4" />
                Información del rival
              </div>
              <h2 className="mt-1 text-headline-md text-on-surface">
                Real San Juan
              </h2>
              <p className="mt-1 text-body-md text-on-surface-variant">
                Capitán: <span className="font-bold text-on-surface">Carlos Méndez</span>{" "}
                · Plantel de 20 jugadores
              </p>
            </div>
            <span className="hidden size-16 items-center justify-center rounded-sm bg-foreground text-background text-headline-md md:flex">
              RS
            </span>
          </header>

          <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-3">
            <RivalKPI
              icon={Trophy}
              label="Posición"
              value="2°"
              sub="19 pts · 6V 1E 1D"
              accent="primary"
            />
            <RivalKPI
              icon={TrendingUp}
              label="Goleador del rival"
              value="L. Ramos"
              sub="9 goles en el torneo"
            />
            <div className="rounded-lg border border-outline-variant bg-surface-container-low/40 p-4">
              <p className="text-label-md text-on-surface-variant">
                Racha (últimos 5)
              </p>
              <div className="mt-2 flex gap-1.5">
                {rivalForm.map((r, i) => (
                  <span
                    key={`${r}-${i}`}
                    className={cn(
                      "flex size-7 items-center justify-center rounded-sm text-button",
                      r === "W" && "bg-success text-success-foreground",
                      r === "D" && "bg-surface-container-high text-on-surface",
                      r === "L" && "bg-error text-on-error"
                    )}
                  >
                    {r}
                  </span>
                ))}
              </div>
              <p className="mt-2 text-xs text-on-surface-variant">
                3 victorias, 1 empate, 1 derrota
              </p>
            </div>
          </div>
        </article>
      </div>

      {/* Right column */}
      <aside className="flex flex-col gap-6 lg:col-span-4">
        {/* Encuentro */}
        <article className="rounded-lg border border-outline-variant bg-surface-container-lowest">
          <header className="flex items-center gap-2 border-b border-outline-variant p-4 text-headline-sm text-on-surface">
            <Info className="size-4 text-primary" />
            Detalles del encuentro
          </header>
          <dl className="divide-y divide-outline-variant/60 text-body-md">
            <DetailRow icon={MapPin} label="Sede">
              <p className="font-bold text-on-surface">Cancha 1 (Sintética)</p>
              <p className="text-xs text-on-surface-variant">
                Av. Los Atletas 1234, San Borja
              </p>
            </DetailRow>
            <DetailRow icon={Clock} label="Citación">
              <p className="font-bold text-on-surface">17:30</p>
              <p className="text-xs text-on-surface-variant">
                60 min antes del inicio
              </p>
            </DetailRow>
            <DetailRow icon={Flag} label="Árbitro">
              <p className="font-bold text-on-surface">Carlos Andrade</p>
              <p className="text-xs text-on-surface-variant">
                Categoría profesional
              </p>
            </DetailRow>
            <DetailRow icon={Phone} label="Contacto organizador">
              <p className="font-bold text-on-surface">+51 987 654 321</p>
              <p className="text-xs text-on-surface-variant">
                Solo emergencias el día del partido
              </p>
            </DetailRow>
          </dl>
        </article>

        {/* Historial */}
        <article className="rounded-lg border border-outline-variant bg-surface-container-lowest">
          <header className="flex items-center justify-between border-b border-outline-variant p-4">
            <h3 className="flex items-center gap-2 text-headline-sm text-on-surface">
              <History className="size-4 text-primary" />
              Historial vs rival
            </h3>
            <span className="text-label-md text-on-surface-variant">
              últimos 3
            </span>
          </header>
          <ul className="divide-y divide-outline-variant/60">
            {headToHead.map((m) => (
              <li
                key={m.date}
                className="flex items-center justify-between gap-3 px-4 py-3"
              >
                <div className="min-w-0">
                  <p className="text-label-md text-on-surface-variant">
                    {m.date}
                  </p>
                  <p className="truncate text-body-md text-on-surface">
                    <span className="font-bold">{m.home}</span>{" "}
                    <span className="text-on-surface-variant">vs</span>{" "}
                    <span className="font-bold">{m.away}</span>
                  </p>
                </div>
                <span
                  className={cn(
                    "rounded-sm px-2 py-0.5 font-mono text-button",
                    m.result === "win" && "bg-success text-success-foreground",
                    m.result === "draw" && "bg-surface-container-high text-on-surface",
                    m.result === "loss" && "bg-error text-on-error"
                  )}
                >
                  {m.score}
                </span>
              </li>
            ))}
          </ul>
        </article>

        {/* Reglas */}
        <article className="rounded-lg border border-outline-variant bg-surface-container-lowest">
          <header className="flex items-center gap-2 border-b border-outline-variant p-4 text-headline-sm text-on-surface">
            <AlertTriangle className="size-4 text-warning" />
            Reglas y recordatorios
          </header>
          <ul className="divide-y divide-outline-variant/60">
            {reminders.map((r) => (
              <li
                key={r.id}
                className="flex items-start gap-3 px-4 py-3 text-body-md text-on-surface"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                {r.label}
              </li>
            ))}
          </ul>
        </article>
      </aside>
    </div>
  );
}

function CountTile({
  label,
  value,
  sub,
  accent,
  warn,
}: {
  label: string;
  value: string;
  sub: string;
  accent?: boolean;
  warn?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-surface-container-lowest p-3",
        accent
          ? "border-primary/40 bg-primary/5"
          : warn
          ? "border-warning/40 bg-warning/5"
          : "border-outline-variant"
      )}
    >
      <p className="text-label-md text-on-surface-variant">{label}</p>
      <p
        className={cn(
          "text-display-lg leading-none",
          accent && "text-primary",
          warn && "text-warning",
          !accent && !warn && "text-on-surface"
        )}
      >
        {value}
      </p>
      <p className="text-xs text-on-surface-variant">{sub}</p>
    </div>
  );
}

function RivalKPI({
  icon: Icon,
  label,
  value,
  sub,
  accent,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub: string;
  accent?: "primary";
}) {
  return (
    <div className="rounded-lg border border-outline-variant bg-surface-container-low/40 p-4">
      <div className="mb-2 flex items-center gap-2 text-label-md text-on-surface-variant">
        <Icon className="size-4" />
        {label}
      </div>
      <p
        className={cn(
          "text-headline-md leading-tight",
          accent === "primary" ? "text-primary" : "text-on-surface"
        )}
      >
        {value}
      </p>
      <p className="text-xs text-on-surface-variant">{sub}</p>
    </div>
  );
}

function DetailRow({
  icon: Icon,
  label,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3 px-4 py-3">
      <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-sm bg-surface-container-high text-on-surface-variant">
        <Icon className="size-4" />
      </span>
      <div className="min-w-0">
        <p className="text-label-md text-on-surface-variant">{label}</p>
        {children}
      </div>
    </div>
  );
}

