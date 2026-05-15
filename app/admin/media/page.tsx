import Link from "next/link";
import { ChevronRight, ImagePlus, Megaphone, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Media · Liga Pro" };

const assets = [
  { id: 1, label: "Escudo Atlético FC", type: "PNG · 512×512", size: "120 KB" },
  { id: 2, label: "Banner Liga Mayor Apertura", type: "JPG · 1920×640", size: "480 KB" },
  { id: 3, label: "Plantilla redes — fecha 8", type: "PDF · 2 págs", size: "1.1 MB" },
  { id: 4, label: "Logo Torneo Nocturno B", type: "SVG · vector", size: "32 KB" },
];

export default function MediaPage() {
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
        <span className="font-bold text-on-surface">Media</span>
      </nav>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label-md text-primary">Media</p>
          <h1 className="text-display-lg text-on-surface">Recursos del torneo</h1>
          <p className="mt-2 max-w-6xl text-body-md text-on-surface-variant">
            Centraliza escudos, banners y comunicaciones para redes sociales.
            Comparte un enlace público con tus capitanes para descargar todo.
          </p>
        </div>
        <Button>
          <UploadCloud className="size-4" />
          Subir archivo
        </Button>
      </header>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {assets.map((a) => (
            <article
              key={a.id}
              className="flex items-center gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-4 transition-colors hover:border-foreground"
            >
              <span className="flex size-12 items-center justify-center rounded-sm bg-primary-fixed text-on-primary-fixed-variant">
                <ImagePlus className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-button text-on-surface">{a.label}</p>
                <p className="text-xs text-on-surface-variant">
                  {a.type} · {a.size}
                </p>
              </div>
              <Button size="sm" variant="ghost">
                Vista previa
              </Button>
            </article>
          ))}
        </div>

        <aside className="flex flex-col gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-5">
          <div className="flex items-center gap-2">
            <span className="flex size-9 items-center justify-center rounded-sm bg-primary text-primary-foreground">
              <Megaphone className="size-4" />
            </span>
            <h2 className="text-headline-sm text-on-surface">
              Comunicación rápida
            </h2>
          </div>
          <p className="text-body-md text-on-surface-variant">
            Genera el anuncio de fecha automáticamente con los datos del torneo.
            Listo para WhatsApp o Instagram.
          </p>
          <Button>Generar anuncio de fecha</Button>
          <Button variant="outline">Plantilla resultados</Button>
        </aside>
      </section>
    </>
  );
}
