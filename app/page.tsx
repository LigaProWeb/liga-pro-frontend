import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#f5f1e8,_#ebe4d4_45%,_#ddd1bb_100%)] px-6 py-10 text-stone-950">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl flex-col justify-between rounded-[32px] border border-stone-900/10 bg-white/80 p-8 shadow-[0_24px_80px_rgba(52,38,18,0.12)] backdrop-blur md:p-12">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.3em] text-stone-600">
            Liga Amateur Pro
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-6xl">
            Next.js + Tailwind v4 + shadcn/ui quedaron listos como base técnica.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-stone-700 md:text-lg">
            Esta pantalla no modela todavía el dominio del proyecto. Solo valida
            que el frontend quedó inicializado con el stack pedido y con
            componentes reutilizables listos para crecer.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-[1.5fr_1fr]">
          <section className="rounded-[24px] border border-stone-900/10 bg-stone-50 p-6">
            <p className="text-sm font-medium text-stone-500">Stack activo</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Button>shadcn/ui operativo</Button>
              <Button variant="outline">App Router</Button>
              <Button variant="secondary">TypeScript</Button>
            </div>
          </section>
          <section className="rounded-[24px] border border-stone-900/10 bg-stone-950 p-6 text-stone-50">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-400">
              Siguiente paso sugerido
            </p>
            <p className="mt-3 text-sm leading-6 text-stone-200">
              Construir auth, layout de dashboard y primeras pantallas de
              torneos, equipos y partidos sobre esta base.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
