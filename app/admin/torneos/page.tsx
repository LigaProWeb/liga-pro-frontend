import Link from "next/link";
import { CalendarDays, Plus, Trophy, Users } from "lucide-react";
import { Button } from "@/components/ui/button";



export const metadata = { title: "Torneos · Liga Pro" };

type Tournament = {
  id: string;
  name: string;
  sport: string;
  format: "Liga" | "Eliminatoria" | "Grupos + Playoffs";
  teams: number;
  status: "En curso" | "Programado" | "Finalizado";
  matchday: string;
  startDate: string;
};

const tournaments: Tournament[] = [
  {
    id: "1",
    name: "Liga Mayor Apertura 2026",
    sport: "Fútbol 11",
    format: "Liga",
    teams: 12,
    status: "En curso",
    matchday: "Fecha 8 de 22",
    startDate: "Feb 2026",
  },
  {
    id: "2",
    name: "Copa Leyendas",
    sport: "Fútbol 7",
    format: "Eliminatoria",
    teams: 16,
    status: "En curso",
    matchday: "Cuartos de final",
    startDate: "Mar 2026",
  },
  {
    id: "3",
    name: "Torneo Nocturno B",
    sport: "Futsal",
    format: "Grupos + Playoffs",
    teams: 8,
    status: "Programado",
    matchday: "Inicia 20 may",
    startDate: "May 2026",
  },
  {
    id: "4",
    name: "Liga Menor U18",
    sport: "Fútbol 11",
    format: "Liga",
    teams: 10,
    status: "En curso",
    matchday: "Fecha 4 de 18",
    startDate: "Abr 2026",
  },
  {
    id: "5",
    name: "Clausura 2025",
    sport: "Fútbol 11",
    format: "Liga",
    teams: 12,
    status: "Finalizado",
    matchday: "Campeón: Atlético FC",
    startDate: "Ago 2025",
  },
];

const statusStyles: Record<Tournament["status"], string> = {
  "En curso": "border-success/40 bg-success/10 text-success",
  Programado: "border-primary/40 bg-primary-fixed text-on-primary-fixed-variant",
  Finalizado: "border-outline-variant bg-surface-container text-on-surface-variant",
};

export default function TournamentsPage() {
  return (
    <>
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label-md text-primary">Torneos</p>
          <h1 className="text-display-lg text-on-surface">Todos los torneos</h1>
          <p className="mt-2 max-w-6xl text-body-md text-on-surface-variant">
            Crea, gestiona y archiva torneos. Cada uno tiene su propio fixture y
            tabla de posiciones.
          </p>
        </div>
        <Button size="lg" render={<Link href="/admin/torneos/nuevo" />}>
          <Plus className="size-4" />
          Crear torneo
        </Button>
      </header>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {tournaments.map((t) => (
          <Link
            key={t.id}
            href={`/admin/torneos/${t.id}`}
            className="group flex flex-col gap-4 rounded-lg border border-outline-variant bg-surface-container-lowest p-5 transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-[0_8px_24px_-12px_rgba(38,24,18,0.18)]"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-1">
                <span
                  className={`w-fit rounded-sm border px-2 py-0.5 text-label-md ${statusStyles[t.status]}`}
                >
                  {t.status}
                </span>
                <h2 className="text-headline-sm text-on-surface">{t.name}</h2>
                <p className="text-body-md text-on-surface-variant">
                  {t.sport} · {t.format}
                </p>
              </div>
              <span className="flex size-10 items-center justify-center rounded-sm bg-primary-fixed text-on-primary-fixed-variant">
                <Trophy className="size-4" />
              </span>
            </div>

            <dl className="grid grid-cols-2 gap-3 border-t border-outline-variant pt-3">
              <div className="flex items-center gap-2">
                <Users className="size-4 text-on-surface-variant" />
                <div>
                  <dt className="text-label-md text-on-surface-variant">Equipos</dt>
                  <dd className="text-button text-on-surface">{t.teams}</dd>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="size-4 text-on-surface-variant" />
                <div>
                  <dt className="text-label-md text-on-surface-variant">Estado</dt>
                  <dd className="text-button text-on-surface">{t.matchday}</dd>
                </div>
              </div>
            </dl>
          </Link>
        ))}
      </section>
    </>
  );
}
