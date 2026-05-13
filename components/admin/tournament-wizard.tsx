"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Layers,
  ListOrdered,
  Shield,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3 | 4;

type Format = "league" | "knockout" | "groups";

type WizardState = {
  name: string;
  sport: string;
  season: string;
  startDate: string;
  endDate: string;
  format: Format | null;
  teamCount: number;
  rounds: "single" | "double";
  pointsWin: number;
  pointsDraw: number;
  pointsLoss: number;
  yellowsForSuspension: number;
  tieBreak: "goalDiff" | "headToHead";
};

const initial: WizardState = {
  name: "",
  sport: "Fútbol 11",
  season: "Apertura 2026",
  startDate: "",
  endDate: "",
  format: null,
  teamCount: 12,
  rounds: "double",
  pointsWin: 3,
  pointsDraw: 1,
  pointsLoss: 0,
  yellowsForSuspension: 5,
  tieBreak: "goalDiff",
};

const steps = [
  { id: 1, label: "Info básica", icon: Trophy },
  { id: 2, label: "Formato", icon: Layers },
  { id: 3, label: "Reglas", icon: ListOrdered },
  { id: 4, label: "Resumen", icon: Check },
] as const;

export function TournamentWizard() {
  const [step, setStep] = useState<Step>(1);
  const [state, setState] = useState<WizardState>(initial);
  const [submitted, setSubmitted] = useState(false);

  function update<K extends keyof WizardState>(key: K, value: WizardState[K]) {
    setState((s) => ({ ...s, [key]: value }));
  }

  function next() {
    setStep((s) => (s < 4 ? ((s + 1) as Step) : s));
  }

  function prev() {
    setStep((s) => (s > 1 ? ((s - 1) as Step) : s));
  }

  function submit() {
    setSubmitted(true);
  }

  const canAdvance =
    (step === 1 && state.name.trim().length >= 3 && state.startDate) ||
    (step === 2 && state.format !== null) ||
    step === 3 ||
    step === 4;

  if (submitted) {
    return <WizardSuccess name={state.name} />;
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
      {/* Stepper vertical */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <ol className="flex gap-2 overflow-x-auto lg:flex-col lg:gap-1">
          {steps.map(({ id, label, icon: Icon }) => {
            const active = step === id;
            const done = step > id;
            return (
              <li key={id} className="flex-1 lg:flex-none">
                <button
                  type="button"
                  onClick={() => done && setStep(id as Step)}
                  disabled={!done && !active}
                  className={cn(
                    "flex w-full items-center gap-3 rounded-sm border px-3 py-3 text-left transition-colors",
                    active &&
                      "border-primary bg-primary-fixed text-on-primary-fixed-variant",
                    done &&
                      "border-outline-variant bg-surface-container-lowest text-on-surface hover:border-foreground",
                    !active && !done &&
                      "border-outline-variant bg-surface-container-low text-on-surface-variant"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-sm",
                      active && "bg-primary text-primary-foreground",
                      done && "bg-foreground text-background",
                      !active && !done && "bg-surface-container-high text-on-surface-variant"
                    )}
                  >
                    {done ? <Check className="size-4" /> : <Icon className="size-4" />}
                  </span>
                  <div className="flex min-w-0 flex-col leading-tight">
                    <span className="text-label-md">Paso {id}</span>
                    <span className="text-button truncate">{label}</span>
                  </div>
                </button>
              </li>
            );
          })}
        </ol>
      </aside>

      {/* Panel del paso */}
      <section className="rounded-lg border border-outline-variant bg-surface-container-lowest p-6 md:p-8">
        {step === 1 && <StepBasics state={state} update={update} />}
        {step === 2 && <StepFormat state={state} update={update} />}
        {step === 3 && <StepRules state={state} update={update} />}
        {step === 4 && <StepReview state={state} />}

        <div className="mt-8 flex items-center justify-between border-t border-outline-variant pt-6">
          <Button
            variant="ghost"
            onClick={prev}
            disabled={step === 1}
            type="button"
          >
            <ArrowLeft className="size-4" />
            Anterior
          </Button>
          {step < 4 ? (
            <Button onClick={next} disabled={!canAdvance} type="button">
              Continuar
              <ArrowRight className="size-4" />
            </Button>
          ) : (
            <Button onClick={submit} type="button">
              <Shield className="size-4" />
              Crear torneo
            </Button>
          )}
        </div>
      </section>
    </div>
  );
}

function StepBasics({
  state,
  update,
}: {
  state: WizardState;
  update: <K extends keyof WizardState>(k: K, v: WizardState[K]) => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-label-md text-primary">Paso 1</p>
        <h2 className="text-headline-lg text-on-surface">Información básica</h2>
        <p className="mt-1 text-body-md text-on-surface-variant">
          Datos generales del torneo. Podrás editarlos después.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Input
          label="Nombre del torneo"
          required
          value={state.name}
          onChange={(v) => update("name", v)}
          placeholder="Liga Mayor Apertura 2026"
        />
        <Select
          label="Deporte"
          value={state.sport}
          onChange={(v) => update("sport", v)}
          options={[
            "Fútbol 11",
            "Fútbol 7",
            "Futsal",
            "Básquetbol",
            "Vóleibol",
            "Otro",
          ]}
        />
        <Input
          label="Temporada"
          value={state.season}
          onChange={(v) => update("season", v)}
          placeholder="Apertura 2026"
        />
        <div className="grid grid-cols-2 gap-3">
          <Input
            type="date"
            label="Inicio"
            required
            value={state.startDate}
            onChange={(v) => update("startDate", v)}
          />
          <Input
            type="date"
            label="Cierre estimado"
            value={state.endDate}
            onChange={(v) => update("endDate", v)}
          />
        </div>
      </div>
    </div>
  );
}

function StepFormat({
  state,
  update,
}: {
  state: WizardState;
  update: <K extends keyof WizardState>(k: K, v: WizardState[K]) => void;
}) {
  const formats: {
    id: Format;
    title: string;
    body: string;
    chip: string;
  }[] = [
    {
      id: "league",
      title: "Liga (todos contra todos)",
      body: "Todos los equipos se enfrentan en una o dos vueltas. Gana quien suma más puntos.",
      chip: "Recomendado",
    },
    {
      id: "knockout",
      title: "Eliminatoria directa",
      body: "Bracket de mata-mata. El perdedor queda fuera. Ideal para copas rápidas.",
      chip: "Rápido",
    },
    {
      id: "groups",
      title: "Fase de grupos + playoffs",
      body: "Equipos en grupos, los mejores avanzan a una llave eliminatoria.",
      chip: "Mundialista",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-label-md text-primary">Paso 2</p>
        <h2 className="text-headline-lg text-on-surface">Formato de competencia</h2>
        <p className="mt-1 text-body-md text-on-surface-variant">
          Define cómo se enfrentan los equipos. Esto determina el calendario.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {formats.map((f) => {
          const selected = state.format === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => update("format", f.id)}
              aria-pressed={selected}
              className={cn(
                "flex flex-col gap-3 rounded-sm border p-4 text-left transition-all",
                selected
                  ? "border-primary bg-primary-fixed shadow-[inset_0_0_0_1px_var(--primary)]"
                  : "border-outline-variant bg-surface-container-low hover:border-foreground"
              )}
            >
              <span className="text-label-md text-primary">{f.chip}</span>
              <h3 className="text-headline-sm text-on-surface">{f.title}</h3>
              <p className="text-body-md text-on-surface-variant">{f.body}</p>
              {selected && (
                <span className="mt-auto inline-flex items-center gap-1 text-button text-primary">
                  <Check className="size-4" />
                  Seleccionado
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 border-t border-outline-variant pt-6 md:grid-cols-2">
        <Input
          type="number"
          label="Cantidad estimada de equipos"
          value={String(state.teamCount)}
          onChange={(v) => update("teamCount", Math.max(2, Number(v) || 0))}
        />
        {state.format === "league" && (
          <Select
            label="Número de vueltas"
            value={state.rounds}
            onChange={(v) => update("rounds", v as WizardState["rounds"])}
            options={[
              { value: "single", label: "Una vuelta (ida)" },
              { value: "double", label: "Dos vueltas (ida y vuelta)" },
            ]}
          />
        )}
      </div>
    </div>
  );
}

function StepRules({
  state,
  update,
}: {
  state: WizardState;
  update: <K extends keyof WizardState>(k: K, v: WizardState[K]) => void;
}) {
  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-label-md text-primary">Paso 3</p>
        <h2 className="text-headline-lg text-on-surface">Reglas y puntuación</h2>
        <p className="mt-1 text-body-md text-on-surface-variant">
          Define cómo se reparten los puntos y las sanciones automáticas.
        </p>
      </header>

      <div className="rounded-sm border border-outline-variant bg-surface-container-low p-4">
        <p className="text-button text-on-surface">Puntuación</p>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Input
            type="number"
            label="Victoria"
            value={String(state.pointsWin)}
            onChange={(v) => update("pointsWin", Number(v) || 0)}
          />
          <Input
            type="number"
            label="Empate"
            value={String(state.pointsDraw)}
            onChange={(v) => update("pointsDraw", Number(v) || 0)}
          />
          <Input
            type="number"
            label="Derrota"
            value={String(state.pointsLoss)}
            onChange={(v) => update("pointsLoss", Number(v) || 0)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Input
          type="number"
          label="Amarillas para suspensión"
          value={String(state.yellowsForSuspension)}
          onChange={(v) => update("yellowsForSuspension", Number(v) || 0)}
        />
        <Select
          label="Criterio de desempate"
          value={state.tieBreak}
          onChange={(v) => update("tieBreak", v as WizardState["tieBreak"])}
          options={[
            { value: "goalDiff", label: "Diferencia de goles" },
            { value: "headToHead", label: "Resultado entre equipos" },
          ]}
        />
      </div>
    </div>
  );
}

function StepReview({ state }: { state: WizardState }) {
  const formatLabel: Record<Format, string> = {
    league: "Liga (todos contra todos)",
    knockout: "Eliminatoria directa",
    groups: "Grupos + playoffs",
  };

  const rows: { label: string; value: string }[] = [
    { label: "Nombre", value: state.name || "—" },
    { label: "Deporte", value: state.sport },
    { label: "Temporada", value: state.season },
    {
      label: "Fechas",
      value: state.startDate
        ? `${state.startDate}${state.endDate ? ` → ${state.endDate}` : ""}`
        : "Sin definir",
    },
    {
      label: "Formato",
      value: state.format ? formatLabel[state.format] : "Sin definir",
    },
    { label: "Equipos", value: String(state.teamCount) },
    {
      label: "Vueltas",
      value: state.rounds === "double" ? "Ida y vuelta" : "Una vuelta",
    },
    {
      label: "Puntuación",
      value: `V ${state.pointsWin} · E ${state.pointsDraw} · D ${state.pointsLoss}`,
    },
    {
      label: "Suspensión por amarillas",
      value: `${state.yellowsForSuspension} TA`,
    },
    {
      label: "Desempate",
      value:
        state.tieBreak === "goalDiff"
          ? "Diferencia de goles"
          : "Resultado entre equipos",
    },
  ];

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-label-md text-primary">Paso 4</p>
        <h2 className="text-headline-lg text-on-surface">Resumen</h2>
        <p className="mt-1 text-body-md text-on-surface-variant">
          Revisa la configuración. Podrás editar todo más tarde.
        </p>
      </header>

      <dl className="grid grid-cols-1 divide-y divide-outline-variant overflow-hidden rounded-sm border border-outline-variant">
        {rows.map((r) => (
          <div
            key={r.label}
            className="grid grid-cols-[160px_1fr] gap-4 bg-surface-container-lowest px-4 py-3"
          >
            <dt className="text-label-md text-on-surface-variant">{r.label}</dt>
            <dd className="text-body-md font-bold text-on-surface">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function WizardSuccess({ name }: { name: string }) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-lg border border-outline-variant bg-surface-container-lowest p-12 text-center">
      <div className="flex size-16 items-center justify-center rounded-sm bg-success text-success-foreground">
        <Check className="size-8" />
      </div>
      <h2 className="text-headline-lg text-on-surface">¡Torneo creado!</h2>
      <p className="max-w-md text-body-md text-on-surface-variant">
        <span className="font-bold">{name || "Tu torneo"}</span> está listo. Ahora
        puedes inscribir equipos y generar el calendario.
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        <Button render={<Link href="/admin/torneos/1" />}>Ver torneo</Button>
        <Button variant="outline" render={<Link href="/admin/equipos" />}>
          Inscribir equipos
        </Button>
      </div>
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-label-md text-on-surface">
        {label}
        {required && <span className="ml-1 text-error">*</span>}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="h-11 rounded-sm border border-outline-variant bg-surface-container-lowest px-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors hover:border-outline focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring"
      />
    </label>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: (string | { value: string; label: string })[];
}) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="text-label-md text-on-surface">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="h-11 rounded-sm border border-outline-variant bg-surface-container-lowest px-3 text-body-md text-on-surface transition-colors hover:border-outline focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring"
      >
        {options.map((o) => {
          const v = typeof o === "string" ? o : o.value;
          const l = typeof o === "string" ? o : o.label;
          return (
            <option key={v} value={v}>
              {l}
            </option>
          );
        })}
      </select>
    </label>
  );
}
