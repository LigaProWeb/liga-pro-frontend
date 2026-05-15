import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Partidos · Liga Pro" };

type MatchStatus = "Programado" | "En vivo" | "Finalizado";

type Match = {
  id: string;
  date: string;
  weekday: string;
  time: string;
  home: string;
  away: string;
  tournament: string;
  venue: string;
  status: MatchStatus;
  score?: string;
};

const matches: Match[] = [
  { id: "m-001", date: "13 may", weekday: "Mar", time: "18:30", home: "Atlético FC", away: "Real San Juan", tournament: "Liga Mayor Apertura", venue: "Cancha 1", status: "Programado" },
  { id: "m-002", date: "13 may", weekday: "Mar", time: "19:45", home: "Deportivo Norte", away: "Los Pumas", tournament: "Torneo Nocturno B", venue: "Cancha Principal", status: "Programado" },
  { id: "m-003", date: "13 may", weekday: "Mar", time: "21:00", home: "Veteranos Unidos", away: "Club Central", tournament: "Copa Leyendas", venue: "Cancha 2", status: "Programado" },
  { id: "m-004", date: "14 may", weekday: "Mié", time: "10:00", home: "Sporting Juvenil", away: "Academia FC", tournament: "Liga Menor U18", venue: "Cancha 1", status: "Programado" },
  { id: "m-005", date: "06 may", weekday: "Mar", time: "18:30", home: "Atlético FC", away: "Los Pumas", tournament: "Liga Mayor Apertura", venue: "Cancha 1", status: "Finalizado", score: "3 – 1" },
  { id: "m-006", date: "06 may", weekday: "Mar", time: "19:45", home: "Real San Juan", away: "Club Central", tournament: "Liga Mayor Apertura", venue: "Cancha Principal", status: "Finalizado", score: "2 – 0" },
];

const statusStyles: Record<MatchStatus, string> = {
  Programado: "border-primary/40 bg-primary-fixed text-on-primary-fixed-variant",
  "En vivo": "border-error/40 bg-error/10 text-error",
  Finalizado: "border-outline-variant bg-surface-container text-on-surface-variant",
};

export default function MatchesPage() {
  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex items-center gap-2 text-body-md text-on-surface-variant"
      >
        <Link href="/admin/dashboard" className="hover:text-primary">
          Dashboard
        </Link>
        <ChevronRight className="size-3" />
        <span className="font-bold text-on-surface">Partidos</span>
      </nav>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label-md text-primary">Partidos</p>
          <h1 className="text-display-lg text-on-surface">Calendario general</h1>
          <p className="mt-2 max-w-6xl text-body-md text-on-surface-variant">
            Programa, observa y registra el resultado de cada encuentro. Filtra
            por torneo o fecha desde aquí.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" render={<Link href="/admin/torneos" />}>
            <CalendarDays className="size-4" />
            Ver por torneo
          </Button>
          <Button>
            <Plus className="size-4" />
            Programar partido
          </Button>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
        {matches.map((m) => (
          <article
            key={m.id}
            className="group flex flex-col gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-5 transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-[0_8px_24px_-12px_rgba(38,24,18,0.18)]"
          >
            <header className="flex items-center justify-between">
              <span
                className={`rounded-sm border px-2 py-0.5 text-label-md ${statusStyles[m.status]}`}
              >
                {m.status}
              </span>
              <span className="text-label-md text-on-surface-variant">
                {m.weekday} {m.date} · {m.time}
              </span>
            </header>

            <div className="flex items-center justify-between gap-3">
              <p className="text-headline-sm text-on-surface">{m.home}</p>
              {m.score ? (
                <span className="rounded-sm bg-foreground px-2 py-0.5 font-mono text-button text-background">
                  {m.score}
                </span>
              ) : (
                <span className="text-label-md text-on-surface-variant">vs</span>
              )}
              <p className="text-headline-sm text-on-surface">{m.away}</p>
            </div>

            <p className="text-xs uppercase tracking-wide text-primary">
              {m.tournament}
            </p>

            <footer className="flex items-center justify-between border-t border-outline-variant pt-3 text-body-md text-on-surface-variant">
              <span className="flex items-center gap-1.5">
                <MapPin className="size-4" />
                {m.venue}
              </span>
              <Link
                href={`/capitan/partidos/${m.id}`}
                className="inline-flex items-center gap-1 text-button text-primary transition-colors hover:underline"
              >
                {m.status === "Finalizado" ? (
                  <>
                    <CheckCircle2 className="size-4" /> Ver acta
                  </>
                ) : (
                  <>
                    <Clock className="size-4" /> Ver detalle
                  </>
                )}
              </Link>
            </footer>
          </article>
        ))}
      </section>
    </>
  );
}
