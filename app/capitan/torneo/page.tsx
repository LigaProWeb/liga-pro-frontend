import Link from "next/link";
import { ChevronRight, ExternalLink, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Mi torneo · Liga Pro" };

type StandingRow = {
  rank: number;
  team: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  diff: number;
  points: number;
};

const standings: StandingRow[] = [
  { rank: 1, team: "Atlético FC", played: 8, wins: 7, draws: 1, losses: 0, diff: 15, points: 22 },
  { rank: 2, team: "Real San Juan", played: 8, wins: 6, draws: 1, losses: 1, diff: 10, points: 19 },
  { rank: 3, team: "Deportivo Norte", played: 8, wins: 5, draws: 2, losses: 1, diff: 8, points: 17 },
  { rank: 4, team: "Los Pumas", played: 8, wins: 4, draws: 1, losses: 3, diff: 1, points: 13 },
  { rank: 5, team: "Club Central", played: 8, wins: 3, draws: 2, losses: 3, diff: -1, points: 11 },
  { rank: 6, team: "Veteranos Unidos", played: 8, wins: 3, draws: 1, losses: 4, diff: -3, points: 10 },
  { rank: 7, team: "Sporting Juvenil", played: 8, wins: 2, draws: 2, losses: 4, diff: -5, points: 8 },
  { rank: 8, team: "Academia FC", played: 8, wins: 1, draws: 1, losses: 6, diff: -12, points: 4 },
];

const topScorers = [
  { name: "Juan Pérez", team: "Atlético FC", goals: 12 },
  { name: "Luis Ramos", team: "Real San Juan", goals: 9 },
  { name: "Felipe Vega", team: "Deportivo Norte", goals: 8 },
];

export default function CaptainTournamentPage() {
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
        <span className="font-bold text-on-surface">Mi torneo</span>
      </nav>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label-md text-primary">Liga Mayor Apertura · Fútbol 11</p>
          <h1 className="text-display-lg text-on-surface">Tu torneo</h1>
          <p className="mt-2 max-w-6xl text-body-md text-on-surface-variant">
            La tabla y los líderes de goleo. Atlético FC lidera con paso firme.
          </p>
        </div>
        <Button variant="outline" render={<Link href="/admin/torneos/1" />}>
          <ExternalLink className="size-4" />
          Ver detalle público
        </Button>
      </header>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <article className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
          <header className="flex items-center justify-between border-b border-outline-variant bg-surface-container-low p-4">
            <h2 className="text-headline-sm text-on-surface">Tabla de posiciones</h2>
            <Trophy className="size-4 text-primary" />
          </header>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-outline-variant bg-surface-container-low text-label-md text-on-surface-variant">
                  <th className="p-3 pl-4">#</th>
                  <th className="p-3">Equipo</th>
                  <th className="p-3 text-center">PJ</th>
                  <th className="p-3 text-center">G</th>
                  <th className="p-3 text-center">E</th>
                  <th className="p-3 text-center">P</th>
                  <th className="p-3 text-center">DG</th>
                  <th className="p-3 pr-4 text-right">Pts</th>
                </tr>
              </thead>
              <tbody className="text-body-md text-on-surface">
                {standings.map((row) => {
                  const isMe = row.team === "Atlético FC";
                  return (
                    <tr
                      key={row.rank}
                      className={
                        "border-b border-outline-variant/40 transition-colors hover:bg-surface-container-low " +
                        (isMe ? "bg-primary-fixed/40" : "")
                      }
                    >
                      <td className="p-3 pl-4">
                        <span
                          className={
                            "inline-flex size-7 items-center justify-center rounded-sm text-button " +
                            (row.rank <= 3
                              ? "bg-primary text-primary-foreground"
                              : "bg-surface-container-high text-on-surface")
                          }
                        >
                          {row.rank}
                        </span>
                      </td>
                      <td className="p-3 font-bold">
                        {row.team}
                        {isMe && (
                          <span className="ml-2 rounded-sm border border-primary/40 bg-primary-fixed px-1.5 py-0.5 text-label-md text-on-primary-fixed-variant">
                            Tú
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-center font-mono">{row.played}</td>
                      <td className="p-3 text-center font-mono">{row.wins}</td>
                      <td className="p-3 text-center font-mono">{row.draws}</td>
                      <td className="p-3 text-center font-mono">{row.losses}</td>
                      <td
                        className={
                          "p-3 text-center font-mono font-bold " +
                          (row.diff > 0
                            ? "text-success"
                            : row.diff < 0
                            ? "text-error"
                            : "")
                        }
                      >
                        {row.diff > 0 ? `+${row.diff}` : row.diff}
                      </td>
                      <td className="p-3 pr-4 text-right text-headline-sm">
                        {row.points}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </article>

        <aside className="flex flex-col gap-4 rounded-lg border border-outline-variant bg-surface-container-lowest p-5">
          <h2 className="text-headline-sm text-on-surface">Goleadores</h2>
          <ol className="flex flex-col gap-3">
            {topScorers.map((s, i) => (
              <li
                key={s.name}
                className="flex items-center justify-between gap-2 rounded-sm border border-outline-variant bg-surface-container-low p-2"
              >
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-sm bg-foreground text-background text-label-md">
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
          <p className="text-xs text-on-surface-variant">
            Actualizado al cierre de la fecha 7.
          </p>
        </aside>
      </section>
    </>
  );
}
