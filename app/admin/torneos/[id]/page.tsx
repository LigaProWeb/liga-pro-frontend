import Link from "next/link";
import {
  CalendarDays,
  ChevronRight,
  Pencil,
  Share2,
  Trophy,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { TournamentDetailTabs } from "@/components/admin/tournament-detail-tabs";

export const metadata = {
  title: "Detalle de torneo · Liga Pro",
};

export default async function TournamentDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-4 flex items-center gap-2 text-body-md text-on-surface-variant"
      >
        <Link href="/admin/dashboard" className="hover:text-primary">
          Dashboard
        </Link>
        <ChevronRight className="size-3" />
        <Link href="/admin/torneos" className="hover:text-primary">
          Torneos
        </Link>
        <ChevronRight className="size-3" />
        <span className="font-bold text-on-surface">Liga Mayor Apertura</span>
      </nav>

      {/* Hero header */}
      <section className="mb-8 overflow-hidden rounded-lg border border-outline-variant bg-inverse-surface text-inverse-on-surface">
        <div className="relative px-6 py-8 md:px-10 md:py-10">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-20 -top-20 size-[320px] rounded-full bg-primary/25 blur-3xl"
          />
          <div className="relative flex flex-wrap items-start justify-between gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="rounded-sm border border-success/50 bg-success/15 px-2 py-0.5 text-label-md text-success">
                  En curso
                </span>
                <span className="text-label-md text-inverse-on-surface/70">
                  ID #{id} · Apertura 2026
                </span>
              </div>
              <h1 className="text-display-lg max-w-6xl">
                Liga Mayor Apertura 2026
              </h1>
              <p className="max-w-6xl text-body-lg text-inverse-on-surface/70">
                Fútbol 11 · formato liga (ida y vuelta) · 12 equipos. Fecha 8 de
                22 en curso.
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="!border-inverse-on-surface !text-inverse-on-surface hover:!bg-inverse-on-surface hover:!text-inverse-surface">
                <Share2 className="size-4" />
                Compartir
              </Button>
              <Button>
                <Pencil className="size-4" />
                Editar
              </Button>
            </div>
          </div>

          <dl className="relative mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">
            <Stat icon={Trophy} label="Líder" value="Atlético FC" sub="22 pts" />
            <Stat icon={Users} label="Equipos" value="12" sub="22 jugadores promedio" />
            <Stat
              icon={CalendarDays}
              label="Próxima fecha"
              value="13 may"
              sub="Fecha 8 · 3 partidos"
            />
            <Stat
              icon={Trophy}
              label="Goleador"
              value="J. Pérez"
              sub="12 goles · Atlético FC"
            />
          </dl>
        </div>
      </section>

      <TournamentDetailTabs />
    </>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground">
        <Icon className="size-4" />
      </span>
      <div>
        <p className="text-label-md text-inverse-on-surface/70">{label}</p>
        <p className="text-headline-sm text-inverse-on-surface">{value}</p>
        <p className="text-xs text-inverse-on-surface/60">{sub}</p>
      </div>
    </div>
  );
}
