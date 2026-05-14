"use client";

import { useMemo, useState } from "react";
import { ChevronRight, Search, SlidersHorizontal, Users } from "lucide-react";
import { cn } from "@/lib/utils";

type TeamStatus = "Activo" | "Pendiente" | "Inactivo";

type Team = {
  id: string;
  name: string;
  initials: string;
  captain: string;
  players: number;
  tournament: string;
  sport: "Fútbol 11" | "Fútbol 7" | "Futsal";
  status: TeamStatus;
  city: string;
  wins: number;
  losses: number;
  draws: number;
};

const teams: Team[] = [
  { id: "1", name: "Atlético FC", initials: "AT", captain: "Miguel Torres", players: 22, tournament: "Liga Mayor Apertura", sport: "Fútbol 11", status: "Activo", city: "Lima Norte", wins: 7, draws: 1, losses: 0 },
  { id: "2", name: "Real San Juan", initials: "RS", captain: "Carlos Méndez", players: 20, tournament: "Liga Mayor Apertura", sport: "Fútbol 11", status: "Activo", city: "Lima Este", wins: 6, draws: 1, losses: 1 },
  { id: "3", name: "Deportivo Norte", initials: "DN", captain: "Andrés López", players: 21, tournament: "Liga Mayor Apertura", sport: "Fútbol 11", status: "Activo", city: "Callao", wins: 5, draws: 2, losses: 1 },
  { id: "4", name: "Los Pumas", initials: "LP", captain: "Sebastián Ruiz", players: 19, tournament: "Torneo Nocturno B", sport: "Futsal", status: "Activo", city: "Lima Sur", wins: 4, draws: 1, losses: 3 },
  { id: "5", name: "Club Central", initials: "CC", captain: "Diego Vargas", players: 22, tournament: "Liga Mayor Apertura", sport: "Fútbol 11", status: "Activo", city: "Centro", wins: 3, draws: 2, losses: 3 },
  { id: "6", name: "Veteranos Unidos", initials: "VU", captain: "Rodrigo Salas", players: 18, tournament: "Copa Leyendas", sport: "Fútbol 7", status: "Pendiente", city: "Lima Norte", wins: 3, draws: 1, losses: 4 },
  { id: "7", name: "Sporting Juvenil", initials: "SJ", captain: "Jorge Pinto", players: 24, tournament: "Liga Menor U18", sport: "Fútbol 11", status: "Activo", city: "Lima Sur", wins: 2, draws: 2, losses: 4 },
  { id: "8", name: "Academia FC", initials: "AC", captain: "Marco Reyes", players: 20, tournament: "Liga Menor U18", sport: "Fútbol 11", status: "Activo", city: "Lima Este", wins: 1, draws: 1, losses: 6 },
  { id: "9", name: "Halcones", initials: "HL", captain: "Iván Quispe", players: 16, tournament: "Sin asignar", sport: "Futsal", status: "Inactivo", city: "Callao", wins: 0, draws: 0, losses: 0 },
];

const statusStyles: Record<TeamStatus, string> = {
  Activo: "border-success/40 bg-success/10 text-success",
  Pendiente: "border-warning/40 bg-warning/10 text-warning",
  Inactivo: "border-outline-variant bg-surface-container text-on-surface-variant",
};

export function TeamsExplorer() {
  const [search, setSearch] = useState("");
  const [sport, setSport] = useState<"all" | Team["sport"]>("all");
  const [status, setStatus] = useState<"all" | TeamStatus>("all");
  const [tournament, setTournament] = useState<string>("all");

  const tournaments = useMemo(
    () => Array.from(new Set(teams.map((t) => t.tournament))),
    []
  );

  const filtered = useMemo(() => {
    return teams.filter((t) => {
      if (sport !== "all" && t.sport !== sport) return false;
      if (status !== "all" && t.status !== status) return false;
      if (tournament !== "all" && t.tournament !== tournament) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        if (
          !t.name.toLowerCase().includes(q) &&
          !t.captain.toLowerCase().includes(q) &&
          !t.city.toLowerCase().includes(q)
        )
          return false;
      }
      return true;
    });
  }, [search, sport, status, tournament]);

  return (
    <div className="flex flex-col gap-6">
      {/* KPIs */}
      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <KPI label="Equipos totales" value={String(teams.length)} />
        <KPI
          label="Activos"
          value={String(teams.filter((t) => t.status === "Activo").length)}
        />
        <KPI
          label="Pendientes"
          value={String(teams.filter((t) => t.status === "Pendiente").length)}
          accent="warning"
        />
        <KPI
          label="Jugadores totales"
          value={String(teams.reduce((acc, t) => acc + t.players, 0))}
        />
      </section>

      {/* Toolbar */}
      <section className="flex flex-col gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por equipo, capitán o ciudad…"
            className="h-10 w-full rounded-sm border border-outline-variant bg-surface-container-low pl-9 pr-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors hover:border-outline focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FilterChip label="Deporte">
            <select
              value={sport}
              onChange={(e) => setSport(e.target.value as typeof sport)}
              className="bg-transparent text-button text-on-surface outline-none"
            >
              <option value="all">Todos</option>
              <option value="Fútbol 11">Fútbol 11</option>
              <option value="Fútbol 7">Fútbol 7</option>
              <option value="Futsal">Futsal</option>
            </select>
          </FilterChip>
          <FilterChip label="Estado">
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as typeof status)}
              className="bg-transparent text-button text-on-surface outline-none"
            >
              <option value="all">Todos</option>
              <option value="Activo">Activo</option>
              <option value="Pendiente">Pendiente</option>
              <option value="Inactivo">Inactivo</option>
            </select>
          </FilterChip>
          <FilterChip label="Torneo">
            <select
              value={tournament}
              onChange={(e) => setTournament(e.target.value)}
              className="bg-transparent text-button text-on-surface outline-none"
            >
              <option value="all">Todos</option>
              {tournaments.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </FilterChip>
          <button
            type="button"
            onClick={() => {
              setSearch("");
              setSport("all");
              setStatus("all");
              setTournament("all");
            }}
            className="ml-1 inline-flex items-center gap-1 rounded-sm border border-outline-variant px-3 py-2 text-button text-on-surface-variant transition-colors hover:border-foreground hover:text-on-surface"
          >
            <SlidersHorizontal className="size-3" />
            Limpiar
          </button>
        </div>
      </section>

      {/* Resultados */}
      <section>
        <header className="mb-3 flex items-baseline justify-between">
          <p className="text-button text-on-surface">
            {filtered.length} resultado{filtered.length === 1 ? "" : "s"}
          </p>
          <p className="text-label-md text-on-surface-variant">
            Ordenado por rendimiento
          </p>
        </header>
        {filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((t) => (
              <TeamCard key={t.id} team={t} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function KPI({
  label,
  value,
  accent,
}: {
  label: string;
  value: string;
  accent?: "warning";
}) {
  return (
    <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
      <p className="text-label-md text-on-surface-variant">{label}</p>
      <p
        className={cn(
          "mt-2 text-headline-lg",
          accent === "warning" ? "text-warning" : "text-on-surface"
        )}
      >
        {value}
      </p>
    </div>
  );
}

function FilterChip({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="inline-flex items-center gap-2 rounded-sm border border-outline-variant bg-surface-container-low px-3 py-2 transition-colors hover:border-foreground">
      <span className="text-label-md text-on-surface-variant">{label}</span>
      {children}
    </label>
  );
}

function TeamCard({ team }: { team: Team }) {
  return (
    <article className="group flex flex-col gap-4 rounded-lg border border-outline-variant bg-surface-container-lowest p-5 transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-[0_8px_24px_-12px_rgba(38,24,18,0.18)]">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-12 items-center justify-center rounded-sm bg-foreground text-background text-headline-sm">
            {team.initials}
          </span>
          <div>
            <h3 className="text-headline-sm text-on-surface">{team.name}</h3>
            <p className="text-body-md text-on-surface-variant">{team.city}</p>
          </div>
        </div>
        <span
          className={cn(
            "rounded-sm border px-2 py-0.5 text-label-md",
            statusStyles[team.status]
          )}
        >
          {team.status}
        </span>
      </div>

      <dl className="grid grid-cols-3 gap-2 border-y border-outline-variant py-3">
        <Pill label="J" value={team.players} />
        <Pill label="G" value={team.wins} accent="success" />
        <Pill label="P" value={team.losses} accent="error" />
      </dl>

      <footer className="flex items-end justify-between">
        <div>
          <p className="text-label-md text-on-surface-variant">Capitán</p>
          <p className="text-body-md font-bold text-on-surface">{team.captain}</p>
          <p className="text-xs text-on-surface-variant">{team.tournament}</p>
        </div>
        <button
          type="button"
          className="inline-flex items-center gap-1 text-button text-primary transition-colors hover:underline"
        >
          Ver detalle
          <ChevronRight className="size-3" />
        </button>
      </footer>
    </article>
  );
}

function Pill({
  label,
  value,
  accent,
}: {
  label: string;
  value: number;
  accent?: "success" | "error";
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-sm bg-surface-container-low py-2">
      <span className="text-label-md text-on-surface-variant">{label}</span>
      <span
        className={cn(
          "text-headline-sm",
          accent === "success" && "text-success",
          accent === "error" && "text-error",
          !accent && "text-on-surface"
        )}
      >
        {value}
      </span>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border-2 border-dashed border-outline-variant bg-surface-container-lowest p-12 text-center text-on-surface-variant">
      <span className="flex size-12 items-center justify-center rounded-sm bg-surface-container">
        <Users className="size-5" />
      </span>
      <p className="text-headline-sm text-on-surface">Sin resultados</p>
      <p className="max-w-sm text-body-md">
        Ajusta los filtros o limpia la búsqueda. Si el equipo aún no existe,
        regístralo desde el botón &ldquo;Nuevo equipo&rdquo;.
      </p>
    </div>
  );
}
