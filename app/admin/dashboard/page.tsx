import {
  AlertTriangle,
  BarChart3,
  Clock,
  Gavel,
  Trophy,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/fade-in";

type UpcomingMatch = {
  time: string;
  day: "Hoy" | "Mañana";
  home: string;
  away: string;
  tournament: string;
  venue: string;
};

type RankRow = {
  rank: number;
  team: string;
  points: number;
  goalDiff: number;
};

type ActivityItem = {
  id: number;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconFg: string;
  title: string;
  body: string;
  when: string;
};

const upcomingMatches: UpcomingMatch[] = [
  {
    time: "18:30",
    day: "Hoy",
    home: "Atlético FC",
    away: "Real San Juan",
    tournament: "Liga Mayor Apertura",
    venue: "Cancha 1 (Sintética)",
  },
  {
    time: "19:45",
    day: "Hoy",
    home: "Deportivo Norte",
    away: "Los Pumas",
    tournament: "Torneo Nocturno B",
    venue: "Cancha Principal",
  },
  {
    time: "21:00",
    day: "Hoy",
    home: "Veteranos Unidos",
    away: "Club Central",
    tournament: "Copa Leyendas",
    venue: "Cancha 2 (Grama)",
  },
  {
    time: "10:00",
    day: "Mañana",
    home: "Sporting Juvenil",
    away: "Academia FC",
    tournament: "Liga Menor U18",
    venue: "Cancha 1 (Sintética)",
  },
];

const topRanking: RankRow[] = [
  { rank: 1, team: "Atlético FC", points: 24, goalDiff: 15 },
  { rank: 2, team: "Real San Juan", points: 21, goalDiff: 10 },
  { rank: 3, team: "Deportivo Norte", points: 19, goalDiff: 8 },
];

const activity: ActivityItem[] = [
  {
    id: 1,
    icon: Gavel,
    iconBg: "bg-error-container",
    iconFg: "text-error",
    title: "Nueva sanción registrada",
    body: "Jugador Juan Pérez (Atlético FC). Motivo: Tarjeta roja directa.",
    when: "Hace 15 min",
  },
  {
    id: 2,
    icon: UserCheck,
    iconBg: "bg-surface-container-high",
    iconFg: "text-on-surface",
    title: "Equipo Nuevo",
    body: "Sporting Juvenil completó su registro en Liga Menor U18.",
    when: "Hace 2 horas",
  },
  {
    id: 3,
    icon: Trophy,
    iconBg: "bg-primary-fixed",
    iconFg: "text-primary-container",
    title: "Resultado finalizado",
    body: "Veteranos Unidos (2) – (1) Club Central · Copa Leyendas.",
    when: "Ayer, 22:30",
  },
];

export default function DashboardPage() {
  return (
    <>
      {/* KPIs */}
      <Stagger className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StaggerItem>
          <StatCard label="Torneos activos" value="12" trend="+2" trendIcon={TrendingUp} />
        </StaggerItem>
        <StaggerItem>
          <StatCard label="Partidos hoy" value="8" trend="Listos" trendIcon={Clock} />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            label="Equipos registrados"
            value="144"
            trend="+12%"
            trendIcon={TrendingUp}
          />
        </StaggerItem>
        <StaggerItem>
          <StatCard
            label="Sanciones pendientes"
            value="3"
            trend="Revisar"
            trendIcon={AlertTriangle}
            variant="error"
          />
        </StaggerItem>
      </Stagger>

      {/* Middle row */}
      <section className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="flex flex-col overflow-hidden rounded-lg border border-outline/30 bg-surface-container-lowest lg:col-span-8">
          <header className="flex items-center justify-between border-b border-outline/30 bg-surface-bright p-4">
            <h2 className="text-headline-sm text-on-surface uppercase">Próximos partidos</h2>
            <button
              type="button"
              className="text-label-md text-secondary transition-colors hover:text-primary-container"
            >
              Ver calendario completo
            </button>
          </header>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left">
              <thead>
                <tr className="border-b border-outline/30 bg-surface-container-low text-label-md text-secondary">
                  <th className="p-2 pl-4 font-bold">Hora</th>
                  <th className="p-2 font-bold">Encuentro</th>
                  <th className="p-2 font-bold">Torneo / Cancha</th>
                  <th className="p-2 pr-4 text-right font-bold">Acción</th>
                </tr>
              </thead>
              <tbody className="text-body-md text-on-surface">
                {upcomingMatches.map((m, i) => (
                  <tr
                    key={`${m.time}-${m.home}`}
                    className={`border-b border-outline/20 transition-colors hover:bg-surface-container-lowest/50 ${
                      i % 2 === 1 ? "bg-[#F9FAFB]" : ""
                    }`}
                  >
                    <td className="whitespace-nowrap p-2 pl-4">
                      <span className="block font-bold text-on-surface">{m.time}</span>
                      <span className="text-xs uppercase text-secondary">{m.day}</span>
                    </td>
                    <td className="p-2">
                      <div className="flex items-center gap-2">
                        <span className="font-bold">{m.home}</span>
                        <span className="font-bold text-secondary">vs</span>
                        <span className="font-bold">{m.away}</span>
                      </div>
                    </td>
                    <td className="p-2">
                      <span className="block text-xs font-bold uppercase text-primary-container">
                        {m.tournament}
                      </span>
                      <span className="text-sm text-secondary">{m.venue}</span>
                    </td>
                    <td className="p-2 pr-4 text-right">
                      <button
                        type="button"
                        className="rounded-sm border-2 border-black bg-transparent px-2 py-1 text-xs text-button text-black transition-colors hover:bg-black hover:text-white"
                      >
                        Ver
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top 3 General */}
        <div className="flex flex-col overflow-hidden rounded-lg border border-outline/30 bg-surface-container-lowest lg:col-span-4">
          <header className="flex items-center justify-between border-b border-outline/30 bg-surface-bright p-4">
            <h2 className="text-headline-sm uppercase text-on-surface">Top 3 General</h2>
            <BarChart3 className="size-5 text-primary-container" />
          </header>
          <div className="flex flex-1 flex-col gap-4 p-4">
            <p className="text-label-md text-secondary">Liga Mayor Apertura</p>
            {topRanking.map((row, idx) => (
              <div
                key={row.rank}
                className={`flex items-center gap-2 rounded-sm border border-outline/20 p-2 transition-colors hover:border-black ${
                  idx % 2 === 0 ? "bg-[#F9FAFB]" : ""
                }`}
              >
                <div
                  className={`flex size-8 items-center justify-center rounded-sm text-headline-sm font-bold ${
                    row.rank === 1
                      ? "bg-primary-container text-on-primary"
                      : "bg-surface-container-high text-on-surface"
                  }`}
                >
                  {row.rank}
                </div>
                <div className="flex-1">
                  <div className="font-bold text-on-surface">{row.team}</div>
                  <div className="text-xs text-secondary">
                    {row.points} Pts | +{row.goalDiff} DG
                  </div>
                </div>
                <div className="flex size-6 items-center justify-center rounded-full border border-outline/30 bg-surface-variant">
                  <Trophy className="size-3 text-on-surface-variant" />
                </div>
              </div>
            ))}
            <button
              type="button"
              className="mt-auto w-full py-1 text-center text-button text-primary transition-colors hover:text-black"
            >
              Ver tabla completa
            </button>
          </div>
        </div>
      </section>

      {/* Actividad Reciente */}
      <section className="rounded-lg border border-outline/30 bg-surface-container-lowest p-4">
        <h2 className="mb-4 border-b border-outline/30 pb-1 text-headline-sm uppercase text-on-surface">
          Actividad reciente
        </h2>
        <div className="space-y-2">
          {activity.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="flex items-start gap-4 rounded-sm p-2 transition-colors hover:bg-[#F9FAFB]"
              >
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-full ${item.iconBg} ${item.iconFg}`}
                >
                  <Icon className="size-5" />
                </div>
                <div className="flex-1">
                  <p className="text-body-md text-on-surface">
                    <span className="font-bold">{item.title}</span>{" "}
                    <span>{item.body}</span>
                  </p>
                  <span className="text-xs text-secondary">{item.when}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

function StatCard({
  label,
  value,
  trend,
  trendIcon: TrendIcon,
  variant,
}: {
  label: string;
  value: string;
  trend: string;
  trendIcon: React.ComponentType<{ className?: string }>;
  variant?: "default" | "error";
}) {
  const isError = variant === "error";
  return (
    <div className="group relative overflow-hidden rounded-lg border border-outline/30 bg-surface-container-lowest p-4 transition-colors duration-200 hover:border-black">
      <div
        className={`absolute -right-4 -top-4 size-16 rounded-bl-full transition-transform group-hover:scale-110 ${
          isError ? "bg-error-container/50" : "bg-surface-container-high/50"
        }`}
      />
      <p className="text-label-md mb-2 text-secondary">{label}</p>
      <div className="flex items-end justify-between">
        <span
          className={`text-display-lg ${isError ? "text-error" : "text-on-surface"}`}
        >
          {value}
        </span>
        <div
          className={`mb-1 flex items-center gap-1 ${
            isError ? "text-error" : "text-primary-container"
          }`}
        >
          <TrendIcon className="size-4" />
          <span className="text-button text-sm">{trend}</span>
        </div>
      </div>
    </div>
  );
}
