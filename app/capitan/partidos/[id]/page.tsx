import Link from "next/link";
import {
  CalendarDays,
  ChevronRight,
  Clock,
  Home,
  MapPin,
  Share2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MatchDetail } from "@/components/captain/match-detail";

export const metadata = {
  title: "Partido vs Real San Juan · Liga Pro",
};

type Match = {
  id: string;
  matchday: string;
  tournament: string;
  status: "scheduled" | "live" | "finished";
  rival: string;
  rivalShort: string;
  rivalInitials: string;
  myInitials: string;
  myTeam: string;
  date: string;
  weekday: string;
  time: string;
  venue: string;
  homeOrAway: "home" | "away";
  daysUntil: number;
};

const match: Match = {
  id: "m-001",
  matchday: "Fecha 8",
  tournament: "Liga Mayor Apertura",
  status: "scheduled",
  rival: "Real San Juan",
  rivalShort: "Real S.J.",
  rivalInitials: "RS",
  myInitials: "AT",
  myTeam: "Atlético FC",
  date: "13 may 2026",
  weekday: "Martes",
  time: "18:30",
  venue: "Cancha 1 (Sintética)",
  homeOrAway: "home",
  daysUntil: 0,
};

export default async function CaptainMatchDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await params;
  const countdownLabel =
    match.daysUntil === 0
      ? "Hoy"
      : match.daysUntil === 1
      ? "Mañana"
      : `Faltan ${match.daysUntil} días`;

  return (
    <>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex items-center gap-2 text-body-md text-on-surface-variant"
      >
        <Link href="/capitan/dashboard" className="hover:text-primary">
          Dashboard
        </Link>
        <ChevronRight className="size-3" />
        <Link href="/capitan/calendario" className="hover:text-primary">
          Calendario
        </Link>
        <ChevronRight className="size-3" />
        <span className="font-bold text-on-surface">
          vs {match.rivalShort}
        </span>
      </nav>

      {/* Hero */}
      <section className="mb-8 overflow-hidden rounded-lg border border-outline-variant bg-inverse-surface text-inverse-on-surface">
        <div className="relative px-6 py-8 md:px-10 md:py-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 -top-24 size-[340px] rounded-full bg-primary/25 blur-3xl"
          />

          <div className="relative flex flex-col gap-8">
            <header className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-sm border border-primary/40 bg-primary-fixed-dim/30 px-2 py-0.5 text-label-md text-primary-fixed-dim">
                  {match.matchday}
                </span>
                <span className="text-label-md text-inverse-on-surface/70">
                  {match.tournament}
                </span>
                <span className="rounded-sm border border-success/50 bg-success/15 px-2 py-0.5 text-label-md text-success">
                  {match.status === "scheduled"
                    ? "Programado"
                    : match.status === "live"
                    ? "En vivo"
                    : "Finalizado"}
                </span>
              </div>
              <Button
                variant="outline"
                className="!border-inverse-on-surface !text-inverse-on-surface hover:!bg-inverse-on-surface hover:!text-inverse-surface"
              >
                <Share2 className="size-4" />
                Compartir
              </Button>
            </header>

            {/* Match centerpiece */}
            <div className="flex flex-col items-center gap-6 md:flex-row md:justify-between">
              <TeamBlock
                name={match.myTeam}
                initials={match.myInitials}
                highlighted
                side={match.homeOrAway === "home" ? "Local" : "Visitante"}
              />

              <div className="flex flex-col items-center gap-2">
                <span className="text-label-md text-inverse-on-surface/70">
                  {match.weekday}
                </span>
                <span className="text-display-lg leading-none">
                  {match.time}
                </span>
                <span className="text-label-md text-inverse-on-surface/70">
                  {match.date}
                </span>
                <span className="mt-2 rounded-sm border border-primary/40 bg-primary px-3 py-1 text-button text-primary-foreground">
                  {countdownLabel}
                </span>
              </div>

              <TeamBlock
                name={match.rival}
                initials={match.rivalInitials}
                side={match.homeOrAway === "home" ? "Visitante" : "Local"}
              />
            </div>

            {/* Meta footer */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-inverse-on-surface/15 pt-5">
              <div className="flex flex-wrap items-center gap-5 text-body-md text-inverse-on-surface/80">
                <span className="flex items-center gap-2">
                  <MapPin className="size-4" />
                  {match.venue}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="size-4" />
                  Citación 17:30
                </span>
                <span className="flex items-center gap-2">
                  <Home className="size-4" />
                  {match.homeOrAway === "home" ? "Jugamos de local" : "Jugamos de visitante"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  className="!border-inverse-on-surface !text-inverse-on-surface hover:!bg-inverse-on-surface hover:!text-inverse-surface"
                >
                  <CalendarDays className="size-4" />
                  Añadir a calendario
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MatchDetail />
    </>
  );
}

function TeamBlock({
  name,
  initials,
  side,
  highlighted,
}: {
  name: string;
  initials: string;
  side: string;
  highlighted?: boolean;
}) {
  return (
    <div className="flex flex-1 flex-col items-center gap-2">
      <span
        className={
          highlighted
            ? "flex size-20 items-center justify-center rounded-sm bg-primary text-headline-lg text-primary-foreground"
            : "flex size-20 items-center justify-center rounded-sm bg-inverse-on-surface text-headline-lg text-inverse-surface"
        }
      >
        {initials}
      </span>
      <span className="text-headline-sm text-inverse-on-surface">{name}</span>
      <span className="rounded-sm border border-inverse-on-surface/30 px-2 py-0.5 text-label-md text-inverse-on-surface/80">
        {side}
      </span>
    </div>
  );
}
