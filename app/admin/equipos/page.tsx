import Link from "next/link";
import { ChevronRight, Plus, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TeamsExplorer } from "@/components/admin/teams-explorer";

export const metadata = { title: "Equipos · Liga Pro" };

export default function TeamsPage() {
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
        <span className="font-bold text-on-surface">Equipos</span>
      </nav>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label-md text-primary">Equipos</p>
          <h1 className="text-display-lg text-on-surface">Gestión de equipos</h1>
          <p className="mt-2 max-w-6xl text-body-md text-on-surface-variant">
            Inscribe, asigna y administra los equipos de tus torneos. Cada
            equipo tiene un capitán que gestiona su plantel.
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Upload className="size-4" />
            Importar CSV
          </Button>
          <Button>
            <Plus className="size-4" />
            Nuevo equipo
          </Button>
        </div>
      </header>

      <TeamsExplorer />
    </>
  );
}
