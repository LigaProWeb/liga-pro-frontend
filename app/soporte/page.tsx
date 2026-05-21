import Link from "next/link";
import { LifeBuoy, Mail, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata = { title: "Soporte · Liga Pro" };

const faqs = [
  {
    q: "¿Cómo creo mi primer torneo?",
    a: "Desde el dashboard, presiona 'Crear torneo' y completa el wizard de 4 pasos. Podrás editar la configuración en cualquier momento.",
  },
  {
    q: "¿Puedo ser organizador y jugador a la vez?",
    a: "Sí. Como organizador puedes inscribirte en uno de tus equipos. Desde 'Cambiar contexto' alternas entre tu vista de organizador y la de capitán.",
  },
  {
    q: "¿Quién puede ver el torneo?",
    a: "Por defecto el torneo es privado: solo los capitanes invitados acceden a su equipo y al fixture. Puedes generar un enlace público de tabla y goleadores.",
  },
  {
    q: "¿Se pueden importar equipos desde CSV?",
    a: "Sí. En la pantalla 'Equipos' usa el botón 'Importar CSV' con el formato sugerido (nombre, capitán, deporte).",
  },
];

export default function SupportPage() {
  return (
    <main className="min-h-screen bg-surface-container-low">
      <div className="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-12 md:px-10">
        <header className="flex items-center gap-3">
          <Link
            href="/"
            className="flex size-10 items-center justify-center rounded-sm bg-foreground text-background"
          >
            <span className="text-label-md">LP</span>
          </Link>
          <div className="flex flex-col leading-tight">
            <span className="text-label-md text-on-surface-variant">Liga Pro</span>
            <span className="text-headline-sm text-on-surface">Centro de ayuda</span>
          </div>
        </header>

        <section className="flex flex-col gap-3">
          <p className="text-label-md text-primary">Soporte</p>
          <h1 className="text-display-lg text-on-surface">
            ¿En qué te ayudamos?
          </h1>
          <p className="max-w-6xl text-body-lg text-on-surface-variant">
            Respondemos en menos de 24 horas. Mientras tanto, encuentra las
            respuestas más frecuentes acá abajo.
          </p>
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Channel
            icon={Mail}
            title="Correo"
            body="soporte@liga-pro.app"
            cta="Escribir"
          />
          <Channel
            icon={MessageCircle}
            title="Chat en vivo"
            body="Lun–Vie · 9 a 18 (PET)"
            cta="Abrir chat"
          />
          <Channel
            icon={LifeBuoy}
            title="Onboarding 1:1"
            body="30 min con un specialist"
            cta="Reservar"
          />
        </section>

        <section className="flex flex-col gap-3">
          <h2 className="text-headline-md text-on-surface">Preguntas frecuentes</h2>
          <ul className="flex flex-col gap-3">
            {faqs.map((f) => (
              <li
                key={f.q}
                className="rounded-lg border border-outline-variant bg-surface-container-lowest p-5"
              >
                <p className="text-button text-on-surface">{f.q}</p>
                <p className="mt-2 text-body-md text-on-surface-variant">{f.a}</p>
              </li>
            ))}
          </ul>
        </section>

        <footer className="flex justify-between border-t border-outline-variant pt-6 text-body-md text-on-surface-variant">
          <Link href="/" className="hover:text-primary">
            ← Volver al inicio
          </Link>
          <Link href="/login" className="font-bold text-primary hover:underline">
            Iniciar sesión
          </Link>
        </footer>
      </div>
    </main>
  );
}

function Channel({
  icon: Icon,
  title,
  body,
  cta,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  body: string;
  cta: string;
}) {
  return (
    <article className="flex flex-col gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-5">
      <span className="flex size-10 items-center justify-center rounded-sm bg-primary-fixed text-on-primary-fixed-variant">
        <Icon className="size-5" />
      </span>
      <div>
        <p className="text-headline-sm text-on-surface">{title}</p>
        <p className="text-body-md text-on-surface-variant">{body}</p>
      </div>
      <Button size="sm" variant="outline" className="w-fit">
        {cta}
      </Button>
    </article>
  );
}
