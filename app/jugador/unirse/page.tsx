import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  KeyRound,
  Search,
  ShieldCheck,
  Trophy,
  UserRound,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Únete como jugador · Liga Pro" };

export default function JoinAsPlayerPage() {
  return (
    <main className="min-h-screen bg-surface-container-low">
      <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-8 px-6 py-12 md:px-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-body-md text-on-surface-variant"
        >
          <Link href="/seleccionar-organizacion" className="hover:text-primary">
            Mis contextos
          </Link>
          <ChevronRight className="size-3" />
          <span className="font-bold text-on-surface">Únete como jugador</span>
        </nav>

        <header className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-label-md text-primary">Perfil de jugador</p>
            <h1 className="text-display-lg text-on-surface">
              Únete a un equipo sin más complicaciones.
            </h1>
            <p className="max-w-6xl text-body-lg text-on-surface-variant">
              Si sólo quieres jugar — sin organizar el torneo ni gestionar el
              plantel — escribe el código que te pasó tu capitán o busca el
              equipo por nombre.
            </p>
          </div>
          <Link
            href="/organizacion/nueva"
            className="group inline-flex items-center gap-2 rounded-sm border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-button text-on-surface transition-colors hover:border-foreground"
          >
            <Trophy className="size-4 text-primary" />
            Quiero organizar un torneo
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </header>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-6">
            {/* Bloque: código de invitación */}
            <form className="flex flex-col gap-5 rounded-lg border border-outline-variant bg-surface-container-lowest p-6 md:p-8">
              <header className="flex items-center gap-3 border-b border-outline-variant pb-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground">
                  <KeyRound className="size-5" />
                </span>
                <div>
                  <h2 className="text-headline-md text-on-surface">
                    Tengo un código de invitación
                  </h2>
                  <p className="text-body-md text-on-surface-variant">
                    Tu capitán te lo envió por WhatsApp o email.
                  </p>
                </div>
              </header>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <Field
                    label="Código del equipo"
                    placeholder="P. ej. ATL-12X9"
                    required
                  />
                </div>
                <Field label="Nombre completo" placeholder="Juan Pérez" required />
                <Field label="Apodo (opcional)" placeholder="Juancho" />
                <Field
                  label="Posición preferida"
                  placeholder="Delantero / Defensa / ..."
                />
                <Field label="Dorsal preferido" placeholder="9" />
              </div>

              <div className="flex flex-wrap justify-end gap-2 border-t border-outline-variant pt-4">
                <Button variant="outline" render={<Link href="/seleccionar-organizacion" />}>
                  Cancelar
                </Button>
                <Button render={<Link href="/jugador/dashboard" />}>
                  Unirme al equipo
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </form>

            {/* Bloque: buscar equipo */}
            <article className="flex flex-col gap-4 rounded-lg border border-outline-variant bg-surface-container-lowest p-6 md:p-8">
              <header className="flex items-center gap-3 border-b border-outline-variant pb-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-foreground text-background">
                  <Search className="size-5" />
                </span>
                <div>
                  <h2 className="text-headline-md text-on-surface">
                    No tengo código, busco equipo
                  </h2>
                  <p className="text-body-md text-on-surface-variant">
                    Mandamos tu solicitud al capitán y, si te acepta, quedas
                    inscrito.
                  </p>
                </div>
              </header>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto]">
                <input
                  type="search"
                  placeholder="Buscar por nombre del equipo o torneo…"
                  className="h-11 rounded-sm border border-outline-variant bg-surface-container-low px-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 hover:border-outline focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring"
                />
                <Button>Buscar</Button>
              </div>

              <ul className="flex flex-col gap-3">
                {sampleTeams.map((t) => (
                  <li
                    key={t.name}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-outline-variant bg-surface-container-low p-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex size-10 items-center justify-center rounded-sm bg-foreground text-background text-headline-sm">
                        {t.initials}
                      </span>
                      <div>
                        <p className="text-button text-on-surface">{t.name}</p>
                        <p className="text-xs text-on-surface-variant">
                          {t.tournament} · {t.players} jugadores
                        </p>
                      </div>
                    </div>
                    <Button size="sm" variant="outline">
                      Solicitar
                    </Button>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          {/* Panel lateral */}
          <aside className="flex flex-col gap-4">
            <article className="rounded-lg border border-outline-variant bg-inverse-surface p-6 text-inverse-on-surface">
              <p className="text-label-md text-primary-fixed-dim">
                Perfil de jugador
              </p>
              <h2 className="mt-2 text-headline-md">
                Sólo lo que necesitas para entrar a la cancha.
              </h2>
              <ul className="mt-4 flex flex-col gap-3">
                <Item icon={UserRound} title="Tu carnet digital">
                  Datos, foto y dorsal, listos para mostrar en la mesa.
                </Item>
                <Item icon={Trophy} title="Tu calendario">
                  Próximos partidos del equipo en una sola vista.
                </Item>
                <Item icon={ShieldCheck} title="Estado disciplinario">
                  Acumulación de amarillas y suspensiones siempre claras.
                </Item>
              </ul>
            </article>

            <article className="rounded-lg border border-outline-variant bg-surface-container-lowest p-6">
              <h3 className="text-headline-sm text-on-surface">
                ¿No estás seguro?
              </h3>
              <p className="mt-2 text-body-md text-on-surface-variant">
                Puedes cambiar de rol en cualquier momento. Si más adelante
                quieres organizar tu propio torneo, lo haces desde tu cuenta sin
                volver a registrarte.
              </p>
              <Link
                href="/soporte"
                className="mt-3 inline-flex items-center gap-1 text-button text-primary hover:underline"
              >
                Ver cómo funciona
                <ArrowRight className="size-4" />
              </Link>
            </article>
          </aside>
        </section>
      </div>
    </main>
  );
}

const sampleTeams = [
  { name: "Atlético FC", initials: "AT", tournament: "Liga Mayor Apertura", players: 22 },
  { name: "Los Pumas", initials: "LP", tournament: "Torneo Nocturno B", players: 19 },
  { name: "Sporting Juvenil", initials: "SJ", tournament: "Liga Menor U18", players: 24 },
];

function Field({
  label,
  placeholder,
  required,
}: {
  label: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-label-md text-on-surface">
        {label}
        {required && <span className="ml-1 text-error">*</span>}
      </span>
      <input
        placeholder={placeholder}
        className="h-11 rounded-sm border border-outline-variant bg-surface-container-low px-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 hover:border-outline focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring"
      />
    </label>
  );
}

function Item({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground">
        <Icon className="size-4" />
      </span>
      <div className="flex flex-col">
        <span className="text-button text-inverse-on-surface">{title}</span>
        <span className="text-xs text-inverse-on-surface/70">{children}</span>
      </div>
    </li>
  );
}
