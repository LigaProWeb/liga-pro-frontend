import Link from "next/link";
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock,
  MapPin,
} from "lucide-react";

export const metadata = { title: "Calendario · Liga Pro" };

type Fixture = {
  id: string;
  matchday: string;
  date: string;
  weekday: string;
  time: string;
  rival: string;
  side: "Local" | "Visitante";
  venue: string;
  tournament: string;
  status: "Programado" | "Finalizado";
  score?: string;
};

const fixtures: Fixture[] = [
  {
    id: "m-001",
    matchday: "Fecha 8",
    date: "13 may 2026",
    weekday: "Mar",
    time: "18:30",
    rival: "Real San Juan",
    side: "Local",
    venue: "Cancha 1 (Sintética)",
    tournament: "Liga Mayor Apertura",
    status: "Programado",
  },
  {
    id: "m-009",
    matchday: "Fecha 9",
    date: "20 may 2026",
    weekday: "Mar",
    time: "19:45",
    rival: "Deportivo Norte",
    side: "Visitante",
    venue: "Cancha Principal",
    tournament: "Liga Mayor Apertura",
    status: "Programado",
  },
  {
    id: "m-010",
    matchday: "Fecha 10",
    date: "27 may 2026",
    weekday: "Mar",
    time: "18:30",
    rival: "Veteranos Unidos",
    side: "Local",
    venue: "Cancha 1 (Sintética)",
    tournament: "Liga Mayor Apertura",
    status: "Programado",
  },
  {
    id: "m-007",
    matchday: "Fecha 7",
    date: "06 may 2026",
    weekday: "Mar",
    time: "18:30",
    rival: "Los Pumas",
    side: "Local",
    venue: "Cancha 1 (Sintética)",
    tournament: "Liga Mayor Apertura",
    status: "Finalizado",
    score: "3 – 1",
  },
  {
    id: "m-006",
    matchday: "Fecha 6",
    date: "29 abr 2026",
    weekday: "Mar",
    time: "21:00",
    rival: "Club Central",
    side: "Visitante",
    venue: "Cancha 2 (Grama)",
    tournament: "Liga Mayor Apertura",
    status: "Finalizado",
    score: "0 – 2",
  },
];

export default function CaptainCalendarPage() {
  const upcoming = fixtures.filter((f) => f.status === "Programado");
  const past = fixtures.filter((f) => f.status === "Finalizado");

  return (
    <>
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex items-center gap-2 text-body-md text-on-surface-variant"
      >
        <Link href="/capitan/dashboard" className="hover:text-primary">
          Dashboard
        </Link>
        <ChevronRight className="size-3" />
        <span className="font-bold text-on-surface">Calendario</span>
      </nav>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label-md text-primary">Calendario</p>
          <h1 className="text-display-lg text-on-surface">Atlético FC</h1>
          <p className="mt-2 max-w-6xl text-body-md text-on-surface-variant">
            Próximos partidos y resultados recientes. Toca uno para preparar
            convocatoria y revisar al rival.
          </p>
        </div>
        <span className="flex items-center gap-2 rounded-sm border border-outline-variant bg-surface-container-lowest px-3 py-2 text-body-md text-on-surface-variant">
          <CalendarDays className="size-4" />
          {upcoming.length} próximos · {past.length} jugados
        </span>
      </header>

      <section className="mb-8">
        <h2 className="mb-3 text-headline-sm text-on-surface">Próximos</h2>
        <ul className="flex flex-col gap-3">
          {upcoming.map((f) => (
            <FixtureRow key={f.id} fixture={f} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 text-headline-sm text-on-surface">Jugados</h2>
        <ul className="flex flex-col gap-3">
          {past.map((f) => (
            <FixtureRow key={f.id} fixture={f} />
          ))}
        </ul>
      </section>
    </>
  );
}

function FixtureRow({ fixture: f }: { fixture: Fixture }) {
  return (
    <li>
      <Link
        href={`/capitan/partidos/${f.id}`}
        className="group flex flex-col gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-4 transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-[0_8px_24px_-12px_rgba(38,24,18,0.18)] md:flex-row md:items-center md:justify-between"
      >
        <div className="flex items-center gap-4">
          <div className="flex w-16 flex-col items-center rounded-sm bg-foreground px-3 py-2 text-center text-background">
            <span className="text-label-md uppercase">{f.weekday}</span>
            <span className="text-headline-sm">{f.date.split(" ")[0]}</span>
            <span className="text-label-md uppercase">
              {f.date.split(" ")[1]}
            </span>
          </div>
          <div>
            <p className="text-label-md text-primary">{f.matchday}</p>
            <p className="text-headline-sm text-on-surface">
              {f.side === "Local" ? "vs " : "@ "}
              {f.rival}
            </p>
            <p className="text-xs text-on-surface-variant">{f.tournament}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 md:flex-col md:items-end">
          <div className="flex items-center gap-3 text-body-md text-on-surface-variant">
            <span className="flex items-center gap-1.5">
              <Clock className="size-4" />
              {f.time}
            </span>
            <span className="flex items-center gap-1.5">
              <MapPin className="size-4" />
              {f.venue}
            </span>
          </div>
          {f.status === "Finalizado" ? (
            <span className="rounded-sm bg-foreground px-2 py-0.5 font-mono text-button text-background">
              {f.score}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 rounded-sm border border-primary/40 bg-primary-fixed px-2 py-0.5 text-label-md text-on-primary-fixed-variant">
              <CheckCircle2 className="size-3" />
              Programado
            </span>
          )}
        </div>
      </Link>
    </li>
  );
}
