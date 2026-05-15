import Link from "next/link";
import {
  ChevronRight,
  Download,
  Gavel,
  Goal,
  ShieldCheck,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Reportes · Liga Pro" };

const reports = [
  {
    icon: Goal,
    title: "Goleadores de mi equipo",
    body: "Quién marca y en qué fechas, ranking interno.",
  },
  {
    icon: Users,
    title: "Asistencia a partidos",
    body: "Qué jugadores faltaron o llegaron tarde a las citaciones.",
  },
  {
    icon: Gavel,
    title: "Acumulación disciplinaria",
    body: "Amarillas y rojas por jugador, riesgo de suspensión.",
  },
  {
    icon: ShieldCheck,
    title: "Convocatorias previas",
    body: "Historial de listas presentadas para descargar.",
  },
];

export default function CaptainReportsPage() {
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
        <span className="font-bold text-on-surface">Reportes</span>
      </nav>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label-md text-primary">Reportes</p>
          <h1 className="text-display-lg text-on-surface">Tu equipo en números</h1>
          <p className="mt-2 max-w-6xl text-body-md text-on-surface-variant">
            Descarga rendimiento, asistencia y disciplina de Atlético FC. Útil
            para reuniones de equipo o reportes al patrocinador.
          </p>
        </div>
      </header>

      <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {reports.map(({ icon: Icon, title, body }) => (
          <article
            key={title}
            className="flex flex-col gap-4 rounded-lg border border-outline-variant bg-surface-container-lowest p-5"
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
                CSV · PDF disponibles
              </span>
              <Button size="sm" variant="outline">
                <Download className="size-3.5" />
                Descargar
              </Button>
            </footer>
          </article>
        ))}
      </section>
    </>
  );
}
