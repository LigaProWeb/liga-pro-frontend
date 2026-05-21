import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  ShieldCheck,
  Trophy,
  UserRound,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Nueva organización · Liga Pro" };

export default function NewOrganizationPage() {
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
          <span className="font-bold text-on-surface">Nueva organización</span>
        </nav>

        <header className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-2">
            <p className="text-label-md text-primary">Organización</p>
            <h1 className="text-display-lg text-on-surface">
              Crea tu organización.
            </h1>
            <p className="max-w-6xl text-body-lg text-on-surface-variant">
              Una organización agrupa torneos, equipos y miembros. Puedes ser
              quien la organiza y, además, capitanear o sólo jugar en uno de
              los equipos.
            </p>
          </div>
          <Link
            href="/jugador/unirse"
            className="group inline-flex items-center gap-2 rounded-sm border border-outline-variant bg-surface-container-lowest px-4 py-2.5 text-button text-on-surface transition-colors hover:border-foreground"
          >
            <UserRound className="size-4 text-primary" />
            Sólo soy jugador
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </header>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          {/* Form principal */}
          <form className="flex flex-col gap-6 rounded-lg border border-outline-variant bg-surface-container-lowest p-6 md:p-8">
            <div className="flex flex-col gap-1 border-b border-outline-variant pb-4">
              <h2 className="text-headline-md text-on-surface">
                Datos de la organización
              </h2>
              <p className="text-body-md text-on-surface-variant">
                Sólo tres datos obligatorios. Lo demás lo configuras después.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field
                label="Nombre de la organización"
                placeholder="Front Office League"
                required
              />
              <Field label="Acrónimo / iniciales" placeholder="FOL" />
              <Field label="Ciudad" placeholder="Lima" />
              <Field label="País" placeholder="Perú" />
              <Select
                label="Deporte principal"
                required
                options={[
                  "Fútbol 11",
                  "Fútbol 7",
                  "Futsal",
                  "Básquetbol",
                  "Vóleibol",
                  "Otro",
                ]}
              />
              <Select
                label="Tamaño estimado"
                options={[
                  "4 – 8 equipos",
                  "8 – 16 equipos",
                  "16 – 32 equipos",
                  "32+ equipos",
                ]}
              />
              <div className="md:col-span-2">
                <Field
                  label="Lema (opcional)"
                  placeholder="Tu liga, con la precisión del front office."
                />
              </div>
            </div>

            <div className="rounded-sm border border-outline-variant bg-surface-container-low p-4">
              <label className="flex items-start gap-3 text-body-md text-on-surface">
                <input
                  type="checkbox"
                  defaultChecked
                  className="mt-0.5 size-4 accent-primary"
                />
                <span>
                  <span className="font-bold">Inscríbeme como capitán</span> de
                  un equipo dentro de esta organización.
                  <span className="block text-xs text-on-surface-variant">
                    Podrás cambiar de rol o agregar más equipos después.
                  </span>
                </span>
              </label>
            </div>

            <div className="flex flex-wrap justify-end gap-2 border-t border-outline-variant pt-5">
              <Button
                variant="outline"
                render={<Link href="/seleccionar-organizacion" />}
              >
                Cancelar
              </Button>
              <Button render={<Link href="/admin/dashboard" />}>
                Crear y continuar
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </form>

          {/* Panel lateral con beneficios */}
          <aside className="flex flex-col gap-4">
            <article className="rounded-lg border border-outline-variant bg-inverse-surface p-6 text-inverse-on-surface">
              <p className="text-label-md text-primary-fixed-dim">
                ¿Qué pasa después?
              </p>
              <h2 className="mt-2 text-headline-md">
                Tu torneo, listo en tres pasos.
              </h2>
              <ol className="mt-4 flex flex-col gap-3">
                <Step n={1} title="Crea la organización">
                  Tres datos y entras al panel del organizador.
                </Step>
                <Step n={2} title="Configura el torneo">
                  Liga, eliminatoria o grupos. Reglas a tu medida.
                </Step>
                <Step n={3} title="Invita capitanes">
                  Cada capitán arma su plantel. Tú validas.
                </Step>
              </ol>
            </article>

            <article className="rounded-lg border border-outline-variant bg-surface-container-lowest p-6">
              <p className="mb-4 text-label-md text-on-surface-variant">
                Lo que viene incluido
              </p>
              <ul className="flex flex-col gap-3">
                <Perk icon={Trophy}>Múltiples torneos y temporadas</Perk>
                <Perk icon={CalendarDays}>Fixture automático y calendario</Perk>
                <Perk icon={Users}>Plantel por equipo con sanciones</Perk>
                <Perk icon={ShieldCheck}>Datos aislados por organización</Perk>
              </ul>
            </article>
          </aside>
        </section>
      </div>
    </main>
  );
}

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

function Select({
  label,
  options,
  required,
}: {
  label: string;
  options: string[];
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-label-md text-on-surface">
        {label}
        {required && <span className="ml-1 text-error">*</span>}
      </span>
      <select className="h-11 rounded-sm border border-outline-variant bg-surface-container-low px-3 text-body-md text-on-surface hover:border-outline focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring">
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Step({
  n,
  title,
  children,
}: {
  n: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-sm bg-primary text-primary-foreground text-button">
        {n}
      </span>
      <div className="flex flex-col">
        <span className="text-button text-inverse-on-surface">{title}</span>
        <span className="text-xs text-inverse-on-surface/70">{children}</span>
      </div>
    </li>
  );
}

function Perk({
  icon: Icon,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-sm bg-primary-fixed text-on-primary-fixed-variant">
        <Icon className="size-4" />
      </span>
      <span className="text-body-md text-on-surface">{children}</span>
    </li>
  );
}
