import Link from "next/link";
import {
  Bell,
  ChevronRight,
  Globe,
  Lock,
  Mail,
  Palette,
  Save,
  ShieldCheck,
  User,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Configuración · Liga Pro" };

export default function SettingsPage() {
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
        <span className="font-bold text-on-surface">Configuración</span>
      </nav>

      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-label-md text-primary">Configuración</p>
          <h1 className="text-display-lg text-on-surface">Cuenta y preferencias</h1>
          <p className="mt-2 max-w-6xl text-body-md text-on-surface-variant">
            Ajusta los datos de tu cuenta de organizador, las notificaciones y
            las reglas globales aplicables a tus torneos.
          </p>
        </div>
        <Button>
          <Save className="size-4" />
          Guardar cambios
        </Button>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card icon={User} title="Perfil de organizador">
          <Field label="Nombre completo" defaultValue="Mauricio Medina" />
          <Field label="Correo" type="email" defaultValue="mauricio@liga-pro.app" />
          <Field label="Teléfono" defaultValue="+51 987 654 321" />
        </Card>

        <Card icon={ShieldCheck} title="Organización">
          <Field label="Nombre de la liga" defaultValue="Front Office League" />
          <Field label="Ciudad / país" defaultValue="Lima, Perú" />
          <Select
            label="Zona horaria"
            options={["America/Lima", "America/Bogota", "America/Mexico_City", "Europe/Madrid"]}
            defaultValue="America/Lima"
          />
        </Card>

        <Card icon={Palette} title="Marca">
          <Field label="Color principal" defaultValue="#FF6B00" />
          <Field label="Lema" defaultValue="Tu liga, con la precisión del front office." />
          <p className="text-xs text-on-surface-variant">
            Los colores se aplican a tablas y badges del torneo.
          </p>
        </Card>

        <Card icon={Bell} title="Notificaciones" colSpan>
          <Toggle label="Avisos por correo cuando un capitán confirme convocatoria" defaultChecked />
          <Toggle label="Resumen semanal del torneo cada lunes" defaultChecked />
          <Toggle label="Alertas push de sanciones disciplinarias" />
        </Card>

        <Card icon={Lock} title="Seguridad">
          <Field label="Contraseña actual" type="password" defaultValue="" />
          <Field label="Nueva contraseña" type="password" defaultValue="" />
          <Field label="Confirmar nueva contraseña" type="password" defaultValue="" />
        </Card>

        <Card icon={Globe} title="Idioma y región">
          <Select
            label="Idioma"
            options={["Español (Perú)", "Español (España)", "English (US)", "Português (BR)"]}
            defaultValue="Español (Perú)"
          />
          <Select
            label="Formato de fecha"
            options={["dd/mm/aaaa", "mm/dd/aaaa", "aaaa-mm-dd"]}
            defaultValue="dd/mm/aaaa"
          />
        </Card>

        <Card icon={Mail} title="Soporte" colSpan>
          <p className="text-body-md text-on-surface-variant">
            ¿Algo no funciona? Escríbenos y respondemos en menos de 24 h.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button variant="outline" render={<Link href="/soporte" />}>
              Centro de ayuda
            </Button>
            <Button>Contactar soporte</Button>
          </div>
        </Card>
      </div>
    </>
  );
}

function Card({
  icon: Icon,
  title,
  children,
  colSpan,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
  colSpan?: boolean;
}) {
  return (
    <section
      className={
        "flex flex-col gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-5 " +
        (colSpan ? "lg:col-span-3" : "")
      }
    >
      <header className="flex items-center gap-2 border-b border-outline-variant pb-3">
        <span className="flex size-9 items-center justify-center rounded-sm bg-primary-fixed text-on-primary-fixed-variant">
          <Icon className="size-4" />
        </span>
        <h2 className="text-headline-sm text-on-surface">{title}</h2>
      </header>
      <div className="flex flex-col gap-3">{children}</div>
    </section>
  );
}

function Field({
  label,
  defaultValue,
  type = "text",
}: {
  label: string;
  defaultValue: string;
  type?: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-label-md text-on-surface">{label}</span>
      <input
        defaultValue={defaultValue}
        type={type}
        className="h-10 rounded-sm border border-outline-variant bg-surface-container-low px-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors hover:border-outline focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring"
      />
    </label>
  );
}

function Select({
  label,
  options,
  defaultValue,
}: {
  label: string;
  options: string[];
  defaultValue: string;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-label-md text-on-surface">{label}</span>
      <select
        defaultValue={defaultValue}
        className="h-10 rounded-sm border border-outline-variant bg-surface-container-low px-3 text-body-md text-on-surface transition-colors hover:border-outline focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

function Toggle({
  label,
  defaultChecked,
}: {
  label: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-sm border border-outline-variant bg-surface-container-low px-3 py-2.5 transition-colors hover:border-outline">
      <span className="text-body-md text-on-surface">{label}</span>
      <input
        type="checkbox"
        defaultChecked={defaultChecked}
        className="size-5 accent-primary"
      />
    </label>
  );
}
