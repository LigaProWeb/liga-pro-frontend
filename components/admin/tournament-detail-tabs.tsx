"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

type Tab = "resumen" | "equipos" | "calendario" | "tabla";

type StandingRow = {
  rank: number;
  team: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  gf: number;
  ga: number;
  diff: number;
  points: number;
};

type Fixture = {
  matchday: string;
  date: string;
  matches: { home: string; away: string; time: string; venue: string; status: "scheduled" | "played" | "live"; score?: string }[];
};

type TeamEntry = {
  name: string;
  captain: string;
  players: number;
  status: "Inscrito" | "Pendiente";
};

const standings: StandingRow[] = [
  { rank: 1, team: "Atlético FC", played: 8, wins: 7, draws: 1, losses: 0, gf: 22, ga: 7, diff: 15, points: 22 },
  { rank: 2, team: "Real San Juan", played: 8, wins: 6, draws: 1, losses: 1, gf: 18, ga: 8, diff: 10, points: 19 },
  { rank: 3, team: "Deportivo Norte", played: 8, wins: 5, draws: 2, losses: 1, gf: 16, ga: 8, diff: 8, points: 17 },
  { rank: 4, team: "Los Pumas", played: 8, wins: 4, draws: 1, losses: 3, gf: 12, ga: 11, diff: 1, points: 13 },
  { rank: 5, team: "Club Central", played: 8, wins: 3, draws: 2, losses: 3, gf: 10, ga: 11, diff: -1, points: 11 },
  { rank: 6, team: "Veteranos Unidos", played: 8, wins: 3, draws: 1, losses: 4, gf: 9, ga: 12, diff: -3, points: 10 },
  { rank: 7, team: "Sporting Juvenil", played: 8, wins: 2, draws: 2, losses: 4, gf: 8, ga: 13, diff: -5, points: 8 },
  { rank: 8, team: "Academia FC", played: 8, wins: 1, draws: 1, losses: 6, gf: 6, ga: 18, diff: -12, points: 4 },
];

const fixtures: Fixture[] = [
  {
    matchday: "Fecha 8",
    date: "13 may 2026",
    matches: [
      { home: "Atlético FC", away: "Real San Juan", time: "18:30", venue: "Cancha 1", status: "scheduled" },
      { home: "Deportivo Norte", away: "Los Pumas", time: "19:45", venue: "Cancha Principal", status: "scheduled" },
      { home: "Veteranos Unidos", away: "Club Central", time: "21:00", venue: "Cancha 2", status: "scheduled" },
    ],
  },
  {
    matchday: "Fecha 7",
    date: "06 may 2026",
    matches: [
      { home: "Atlético FC", away: "Los Pumas", time: "18:30", venue: "Cancha 1", status: "played", score: "3 – 1" },
      { home: "Real San Juan", away: "Club Central", time: "19:45", venue: "Cancha Principal", status: "played", score: "2 – 0" },
      { home: "Deportivo Norte", away: "Academia FC", time: "21:00", venue: "Cancha 2", status: "played", score: "4 – 2" },
    ],
  },
];

const teams: TeamEntry[] = [
  { name: "Atlético FC", captain: "Miguel Torres", players: 22, status: "Inscrito" },
  { name: "Real San Juan", captain: "Carlos Méndez", players: 20, status: "Inscrito" },
  { name: "Deportivo Norte", captain: "Andrés López", players: 21, status: "Inscrito" },
  { name: "Los Pumas", captain: "Sebastián Ruiz", players: 19, status: "Inscrito" },
  { name: "Club Central", captain: "Diego Vargas", players: 22, status: "Inscrito" },
  { name: "Veteranos Unidos", captain: "Rodrigo Salas", players: 18, status: "Pendiente" },
  { name: "Sporting Juvenil", captain: "Jorge Pinto", players: 24, status: "Inscrito" },
  { name: "Academia FC", captain: "Marco Reyes", players: 20, status: "Inscrito" },
];

const tabs: { id: Tab; label: string }[] = [
  { id: "resumen", label: "Resumen" },
  { id: "equipos", label: "Equipos" },
  { id: "calendario", label: "Calendario" },
  { id: "tabla", label: "Tabla" },
];

export function TournamentDetailTabs() {
  const [tab, setTab] = useState<Tab>("resumen");

  return (
    <div className="flex flex-col gap-6">
      {/* Tablist */}
      <div
        role="tablist"
        aria-label="Secciones del torneo"
        className="flex gap-1 overflow-x-auto border-b border-outline-variant"
      >
        {tabs.map((t) => {
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={active}
              type="button"
              onClick={() => setTab(t.id)}
              className={cn(
                "relative -mb-px px-4 py-3 text-button transition-colors",
                active
                  ? "border-b-2 border-primary text-primary"
                  : "border-b-2 border-transparent text-on-surface-variant hover:text-on-surface"
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === "resumen" && <Summary />}
      {tab === "equipos" && <Teams />}
      {tab === "calendario" && <Calendar />}
      {tab === "tabla" && <Standings />}
    </div>
  );
}

function Summary() {
  const leader = standings[0];
  const topScorers = [
    { name: "Juan Pérez", team: "Atlético FC", goals: 12 },
    { name: "Luis Ramos", team: "Real San Juan", goals: 9 },
    { name: "Felipe Vega", team: "Deportivo Norte", goals: 8 },
  ];
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <Card title="Líder actual" span={1}>
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-sm bg-primary text-primary-foreground text-headline-md">
            1
          </div>
          <div>
            <p className="text-headline-sm text-on-surface">{leader.team}</p>
            <p className="text-body-md text-on-surface-variant">
              {leader.points} pts · {leader.wins}V {leader.draws}E {leader.losses}D
            </p>
          </div>
        </div>
      </Card>
      <Card title="Próxima fecha" span={1}>
        <p className="text-headline-sm text-on-surface">{fixtures[0].matchday}</p>
        <p className="text-body-md text-on-surface-variant">{fixtures[0].date}</p>
        <ul className="mt-2 space-y-1 text-body-md text-on-surface">
          {fixtures[0].matches.slice(0, 2).map((m) => (
            <li key={`${m.home}-${m.away}`}>
              <span className="font-bold">{m.home}</span>
              <span className="px-1 text-on-surface-variant">vs</span>
              <span className="font-bold">{m.away}</span>
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Goleadores" span={1}>
        <ol className="space-y-2">
          {topScorers.map((s, i) => (
            <li key={s.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex size-6 items-center justify-center rounded-sm bg-foreground text-background text-label-md">
                  {i + 1}
                </span>
                <div>
                  <p className="text-button text-on-surface">{s.name}</p>
                  <p className="text-xs text-on-surface-variant">{s.team}</p>
                </div>
              </div>
              <span className="text-headline-sm text-primary">{s.goals}</span>
            </li>
          ))}
        </ol>
      </Card>
    </div>
  );
}

function Teams() {
  return (
    <div className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
      <table className="w-full border-collapse text-left">
        <thead className="border-b border-outline-variant bg-surface-container-low text-label-md text-on-surface-variant">
          <tr>
            <th className="p-3 pl-4">Equipo</th>
            <th className="p-3">Capitán</th>
            <th className="p-3">Jugadores</th>
            <th className="p-3 text-right pr-4">Estado</th>
          </tr>
        </thead>
        <tbody className="text-body-md text-on-surface">
          {teams.map((t, i) => (
            <tr
              key={t.name}
              className={cn(
                "border-b border-outline-variant/40 transition-colors hover:bg-surface-container-low",
                i % 2 === 1 && "bg-surface-container-low/40"
              )}
            >
              <td className="p-3 pl-4 font-bold">{t.name}</td>
              <td className="p-3 text-on-surface-variant">{t.captain}</td>
              <td className="p-3 font-mono">{t.players}</td>
              <td className="p-3 pr-4 text-right">
                <span
                  className={cn(
                    "inline-block rounded-sm border px-2 py-0.5 text-label-md",
                    t.status === "Inscrito"
                      ? "border-success/40 bg-success/10 text-success"
                      : "border-warning/40 bg-warning/10 text-warning"
                  )}
                >
                  {t.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Calendar() {
  return (
    <div className="flex flex-col gap-4">
      {fixtures.map((round) => (
        <article
          key={round.matchday}
          className="rounded-lg border border-outline-variant bg-surface-container-lowest"
        >
          <header className="flex items-center justify-between border-b border-outline-variant bg-surface-container-low px-4 py-3">
            <div className="flex items-baseline gap-3">
              <h3 className="text-headline-sm text-on-surface">{round.matchday}</h3>
              <span className="text-body-md text-on-surface-variant">{round.date}</span>
            </div>
            <span className="text-label-md text-on-surface-variant">
              {round.matches.length} partidos
            </span>
          </header>
          <ul className="divide-y divide-outline-variant/60">
            {round.matches.map((m) => (
              <li
                key={`${m.home}-${m.away}`}
                className="flex flex-col gap-2 px-4 py-3 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-center gap-4">
                  <span className="text-button text-on-surface-variant">{m.time}</span>
                  <div className="flex items-center gap-2 text-on-surface">
                    <span className="font-bold">{m.home}</span>
                    {m.status === "played" ? (
                      <span className="rounded-sm bg-foreground px-2 py-0.5 font-mono text-background">
                        {m.score}
                      </span>
                    ) : (
                      <span className="text-on-surface-variant">vs</span>
                    )}
                    <span className="font-bold">{m.away}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs text-on-surface-variant md:text-sm">
                  <span>{m.venue}</span>
                  <span
                    className={cn(
                      "rounded-sm border px-2 py-0.5 text-label-md",
                      m.status === "played"
                        ? "border-outline-variant bg-surface-container text-on-surface-variant"
                        : "border-primary/40 bg-primary-fixed text-on-primary-fixed-variant"
                    )}
                  >
                    {m.status === "played" ? "Finalizado" : "Programado"}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  );
}

function Standings() {
  return (
    <div className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
      <table className="w-full min-w-[700px] border-collapse text-left">
        <thead className="border-b border-outline-variant bg-surface-container-low text-label-md text-on-surface-variant">
          <tr>
            <th className="p-3 pl-4">#</th>
            <th className="p-3">Equipo</th>
            <th className="p-3 text-center">PJ</th>
            <th className="p-3 text-center">G</th>
            <th className="p-3 text-center">E</th>
            <th className="p-3 text-center">P</th>
            <th className="p-3 text-center">GF</th>
            <th className="p-3 text-center">GC</th>
            <th className="p-3 text-center">DG</th>
            <th className="p-3 pr-4 text-right">Pts</th>
          </tr>
        </thead>
        <tbody className="text-body-md text-on-surface">
          {standings.map((row) => {
            const podium = row.rank <= 3;
            return (
              <tr
                key={row.rank}
                className="border-b border-outline-variant/40 transition-colors hover:bg-surface-container-low"
              >
                <td className="p-3 pl-4">
                  <span
                    className={cn(
                      "inline-flex size-7 items-center justify-center rounded-sm text-button",
                      podium
                        ? "bg-primary text-primary-foreground"
                        : "bg-surface-container-high text-on-surface"
                    )}
                  >
                    {row.rank}
                  </span>
                </td>
                <td className="p-3 font-bold">{row.team}</td>
                <td className="p-3 text-center font-mono">{row.played}</td>
                <td className="p-3 text-center font-mono">{row.wins}</td>
                <td className="p-3 text-center font-mono">{row.draws}</td>
                <td className="p-3 text-center font-mono">{row.losses}</td>
                <td className="p-3 text-center font-mono">{row.gf}</td>
                <td className="p-3 text-center font-mono">{row.ga}</td>
                <td
                  className={cn(
                    "p-3 text-center font-mono font-bold",
                    row.diff > 0 && "text-success",
                    row.diff < 0 && "text-error"
                  )}
                >
                  {row.diff > 0 ? `+${row.diff}` : row.diff}
                </td>
                <td className="p-3 pr-4 text-right text-headline-sm text-on-surface">
                  {row.points}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Card({
  title,
  span,
  children,
}: {
  title: string;
  span: number;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "rounded-lg border border-outline-variant bg-surface-container-lowest p-5",
        span === 1 && "lg:col-span-1",
        span === 2 && "lg:col-span-2"
      )}
    >
      <p className="mb-3 text-label-md text-on-surface-variant">{title}</p>
      {children}
    </div>
  );
}
