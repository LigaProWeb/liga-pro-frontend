import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { TournamentWizard } from "@/components/admin/tournament-wizard";

export const metadata = {
  title: "Crear torneo · Liga Pro",
};

export default function NewTournamentPage() {
  return (
    <>
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-body-md text-on-surface-variant"
      >
        <Link href="/admin/dashboard" className="hover:text-primary">
          Dashboard
        </Link>
        <ChevronRight className="size-3" />
        <Link href="/admin/torneos" className="hover:text-primary">
          Torneos
        </Link>
        <ChevronRight className="size-3" />
        <span className="font-bold text-on-surface">Crear torneo</span>
      </nav>

      <header className="mb-8 flex flex-col gap-1">
        <p className="text-label-md text-primary">Nuevo torneo</p>
        <h1 className="text-display-lg text-on-surface">Configura tu torneo.</h1>
        <p className="max-w-6xl text-body-md text-on-surface-variant">
          En 4 pasos generamos la estructura base. Después podrás inscribir
          equipos, generar el fixture y publicar el calendario.
        </p>
      </header>

      <TournamentWizard />
    </>
  );
}
