import Link from "next/link";
import { ChevronRight, Gavel, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Sanciones · Liga Pro" };

type Severity = "Leve" | "Moderada" | "Grave";

type Sanction = {
  id: string;
  player: string;
  team: string;
  reason: string;
  matchday: string;
  tournament: string;
  severity: Severity;
  date: string;
  status: "Pendiente" | "Aplicada";
};

const sanctions: Sanction[] = [
  {
    id: "s-001",
    player: "Juan Pérez",
    team: "Atlético FC",
    reason: "Tarjeta roja directa por juego brusco",
    matchday: "Fecha 7",
    tournament: "Liga Mayor Apertura",
    severity: "Grave",
    date: "06 may 2026",
    status: "Pendiente",
  },
  {
    id: "s-002",
    player: "Roberto Silva",
    team: "Atlético FC",
    reason: "Acumulación de amarillas (4)",
    matchday: "Fecha 6",
    tournament: "Liga Mayor Apertura",
    severity: "Moderada",
    date: "29 abr 2026",
    status: "Aplicada",
  },
  {
    id: "s-003",
    player: "Diego Vargas",
    team: "Club Central",
    reason: "Conducta antideportiva al árbitro",
    matchday: "Fecha 6",
    tournament: "Liga Mayor Apertura",
    severity: "Grave",
    date: "29 abr 2026",
    status: "Pendiente",
  },
  {
    id: "s-004",
    player: "Iván Quispe",
    team: "Halcones",
    reason: "Llegada tarde a citación",
    matchday: "Fecha 3",
    tournament: "Torneo Nocturno B",
    severity: "Leve",
    date: "22 abr 2026",
    status: "Aplicada",
  },
];

const severityStyles: Record<Severity, string> = {
  Leve: "border-outline-variant bg-surface-container text-on-surface-variant",
  Moderada: "border-warning/40 bg-warning/10 text-warning",
  Grave: "border-error/40 bg-error-container text-on-error-container",
};

export default function SanctionsPage() {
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
        <span className="font-bold text-on-surface">Sanciones</span>
      </nav>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label-md text-primary">Sanciones</p>
          <h1 className="text-display-lg text-on-surface">Disciplina</h1>
          <p className="mt-2 max-w-6xl text-body-md text-on-surface-variant">
            Lleva el control de tarjetas, expulsiones y suspensiones. Las
            acumulaciones se aplican automáticamente según las reglas del
            torneo.
          </p>
        </div>
        <Button>
          <Plus className="size-4" />
          Registrar sanción
        </Button>
      </header>

      <section className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead className="border-b border-outline-variant bg-surface-container-low text-label-md text-on-surface-variant">
            <tr>
              <th className="p-3 pl-4">Jugador</th>
              <th className="p-3">Equipo</th>
              <th className="p-3">Motivo</th>
              <th className="p-3">Torneo / fecha</th>
              <th className="p-3">Severidad</th>
              <th className="p-3 pr-4 text-right">Estado</th>
            </tr>
          </thead>
          <tbody className="text-body-md text-on-surface">
            {sanctions.map((s, i) => (
              <tr
                key={s.id}
                className={
                  "border-b border-outline-variant/40 transition-colors hover:bg-surface-container-low " +
                  (i % 2 === 1 ? "bg-surface-container-low/40" : "")
                }
              >
                <td className="p-3 pl-4">
                  <div className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-sm bg-error-container text-on-error-container">
                      <Gavel className="size-4" />
                    </span>
                    <span className="font-bold">{s.player}</span>
                  </div>
                </td>
                <td className="p-3 text-on-surface-variant">{s.team}</td>
                <td className="p-3">{s.reason}</td>
                <td className="p-3 text-on-surface-variant">
                  <p className="text-button text-on-surface">{s.tournament}</p>
                  <p className="text-xs">
                    {s.matchday} · {s.date}
                  </p>
                </td>
                <td className="p-3">
                  <span
                    className={
                      "inline-block rounded-sm border px-2 py-0.5 text-label-md " +
                      severityStyles[s.severity]
                    }
                  >
                    {s.severity}
                  </span>
                </td>
                <td className="p-3 pr-4 text-right">
                  <span
                    className={
                      "inline-block rounded-sm border px-2 py-0.5 text-label-md " +
                      (s.status === "Pendiente"
                        ? "border-warning/40 bg-warning/10 text-warning"
                        : "border-success/40 bg-success/10 text-success")
                    }
                  >
                    {s.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
