import Link from "next/link";
import { ChevronRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RosterExplorer } from "@/components/captain/roster-explorer";

export const metadata = { title: "Plantel · Liga Pro" };

export default function CaptainRosterPage() {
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
        <span className="font-bold text-on-surface">Plantel</span>
      </nav>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label-md text-primary">Plantel</p>
          <h1 className="text-display-lg text-on-surface">Atlético FC</h1>
          <p className="mt-2 max-w-6xl text-body-md text-on-surface-variant">
            Gestiona dorsales, estado físico y disciplinario de tus jugadores.
            Los cambios se sincronizan con el torneo automáticamente.
          </p>
        </div>
        <Button variant="outline">
          <Download className="size-4" />
          Exportar plantel
        </Button>
      </header>

      <RosterExplorer />
    </>
  );
}
