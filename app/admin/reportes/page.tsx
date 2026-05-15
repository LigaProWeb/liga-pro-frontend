import Link from "next/link";
import {
  BarChart3,
  ChevronRight,
  Download,
  FileSpreadsheet,
  Goal,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Reportes · Liga Pro" };

const reports = [
  {
    icon: Trophy,
    title: "Posiciones por torneo",
    body: "Tabla final, puntos, diferencia de goles y forma reciente.",
    cta: "Exportar CSV",
  },
  {
    icon: Goal,
    title: "Goleadores y asistencias",
    body: "Ranking de máximos goleadores y asistentes con filtros.",
    cta: "Generar PDF",
  },
  {
    icon: BarChart3,
    title: "Asistencia y aforos",
    body: "Cantidad de partidos jugados, ausencias y suspensiones.",
    cta: "Generar PDF",
  },
  {
    icon: TrendingUp,
    title: "Rendimiento por equipo",
    body: "Estadística avanzada: posesión, tiros, faltas (cuando aplique).",
    cta: "Exportar CSV",
  },
];

export default function ReportsPage() {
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
        <span className="font-bold text-on-surface">Reportes</span>
      </nav>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label-md text-primary">Reportes</p>
          <h1 className="text-display-lg text-on-surface">Datos y exportaciones</h1>
          <p className="mt-2 max-w-6xl text-body-md text-on-surface-variant">
            Descarga los datos que necesitas. Todo se genera en tiempo real con
            la configuración actual del torneo.
          </p>
        </div>
        <Button variant="outline">
          <FileSpreadsheet className="size-4" />
          Exportar todo
        </Button>
      </header>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {reports.map(({ icon: Icon, title, body, cta }) => (
          <article
            key={title}
            className="group flex flex-col gap-4 rounded-lg border border-outline-variant bg-surface-container-lowest p-5 transition-all hover:-translate-y-0.5 hover:border-foreground hover:shadow-[0_8px_24px_-12px_rgba(38,24,18,0.18)]"
          >
            <header className="flex items-start gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-primary-fixed text-on-primary-fixed-variant">
                <Icon className="size-5" />
              </span>
              <div>
                <h2 className="text-headline-sm text-on-surface">{title}</h2>
                <p className="text-body-md text-on-surface-variant">{body}</p>
              </div>
            </header>
            <footer className="mt-auto flex items-center justify-between border-t border-outline-variant pt-3">
              <span className="text-label-md text-on-surface-variant">
                Datos actualizados al día
              </span>
              <Button size="sm" variant="outline">
                <Download className="size-3.5" />
                {cta}
              </Button>
            </footer>
          </article>
        ))}
      </section>
    </>
  );
}
