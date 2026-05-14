import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b border-border bg-surface">
        <div
          className="mx-auto flex items-center justify-between px-6 py-4"
          style={{ maxWidth: "var(--container-max)" }}
        >
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center bg-foreground text-background">
              <span className="text-label">LP</span>
            </div>
            <div>
              <p className="text-label text-muted-foreground">Liga Pro</p>
              <p className="text-sm font-bold leading-tight">
                Sistema de Gestión de Torneos
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" render={<a href="/login" />}>
              Iniciar sesión
            </Button>
            <Button size="sm" render={<a href="/registro" />}>
              Crear cuenta
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section
        className="mx-auto px-6 py-12"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <p className="text-label text-primary">Design system · pro-athletic performance</p>
        <h1 className="mt-4 text-display max-w-6xl text-foreground">
          Organiza ligas, eliminatorias y fases de grupos con la precisión del front
          office.
        </h1>
        <p
          className="mt-6 max-w-6xl text-muted-foreground"
          style={{
            fontSize: "var(--text-body-lg)",
            lineHeight: "var(--text-body-lg--line-height)",
            fontWeight: 500,
          }}
        >
          Multi-deporte, configurable y enfocado en datos. Esta pantalla valida que los
          tokens de marca (paleta, tipografía Montserrat, radios y spacing) ya están
          aplicados al stack Next.js + Tailwind.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button size="lg">Crear torneo</Button>
          <Button size="lg" variant="outline">
            Ver demo
          </Button>
          <Button size="lg" variant="ghost">
            Documentación
          </Button>
        </div>
      </section>

      {/* Tokens preview */}
      <section
        className="mx-auto px-6 pb-16"
        style={{ maxWidth: "var(--container-max)" }}
      >
        <div className="grid gap-4 md:grid-cols-3">
          <Card title="Foundation">
            <ColorSwatch label="Primary" value="#FF6B00" bg="bg-primary" fg="text-primary-foreground" />
            <ColorSwatch label="Foreground" value="#0A0A0A" bg="bg-foreground" fg="text-background" />
            <ColorSwatch label="Surface" value="#FFFFFF" bg="bg-surface" fg="text-foreground" border />
            <ColorSwatch label="Background" value="#F3F4F6" bg="bg-background" fg="text-foreground" border />
          </Card>

          <Card title="Estados">
            <ColorSwatch label="Success" value="#2E7D32" bg="bg-success" fg="text-success-foreground" />
            <ColorSwatch label="Warning" value="#C2410C" bg="bg-warning" fg="text-warning-foreground" />
            <ColorSwatch label="Destructive" value="#BA1A1A" bg="bg-destructive" fg="text-destructive-foreground" />
            <ColorSwatch label="Muted" value="#4B5563" bg="bg-muted" fg="text-muted-foreground" border />
          </Card>

          <Card title="Tipografía">
            <p className="text-label text-muted-foreground">Label · 12 / uppercase</p>
            <p
              style={{
                fontSize: "var(--text-headline-sm)",
                lineHeight: "var(--text-headline-sm--line-height)",
                fontWeight: 700,
              }}
            >
              Headline sm — 18px
            </p>
            <p
              style={{
                fontSize: "var(--text-headline-md)",
                lineHeight: "var(--text-headline-md--line-height)",
                fontWeight: 700,
              }}
            >
              Headline md — 24px
            </p>
            <p className="text-sm text-muted-foreground">
              Body md — 14px / 1.5 — Montserrat
            </p>
          </Card>
        </div>
      </section>
    </main>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-6">
      <p className="text-label text-muted-foreground">{title}</p>
      <div className="mt-4 flex flex-col gap-2">{children}</div>
    </div>
  );
}

function ColorSwatch({
  label,
  value,
  bg,
  fg,
  border,
}: {
  label: string;
  value: string;
  bg: string;
  fg: string;
  border?: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between rounded px-3 py-2 ${bg} ${fg} ${
        border ? "border border-border" : ""
      }`}
    >
      <span className="text-label">{label}</span>
      <span className="font-mono text-xs">{value}</span>
    </div>
  );
}
