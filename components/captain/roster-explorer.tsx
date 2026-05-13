"use client";

import { useMemo, useState } from "react";
import { MoreVertical, Search, UserPlus } from "lucide-react";
import { cn } from "@/lib/utils";

type Position = "POR" | "DEF" | "MED" | "DEL";
type Status = "Activo" | "Lesionado" | "Sancionado";

type Player = {
  id: string;
  name: string;
  number: number;
  position: Position;
  status: Status;
  age: number;
  matches: number;
  goals: number;
  yellows: number;
  reds: number;
};

const roster: Player[] = [
  { id: "1", name: "Andrés Castro", number: 1, position: "POR", status: "Activo", age: 28, matches: 8, goals: 0, yellows: 1, reds: 0 },
  { id: "2", name: "Miguel Torres", number: 4, position: "DEF", status: "Activo", age: 31, matches: 8, goals: 1, yellows: 2, reds: 0 },
  { id: "3", name: "Diego Lara", number: 5, position: "DEF", status: "Lesionado", age: 26, matches: 5, goals: 0, yellows: 3, reds: 0 },
  { id: "4", name: "Felipe Vega", number: 3, position: "DEF", status: "Activo", age: 24, matches: 8, goals: 2, yellows: 1, reds: 0 },
  { id: "5", name: "Marcos Yáñez", number: 2, position: "DEF", status: "Activo", age: 29, matches: 7, goals: 0, yellows: 2, reds: 0 },
  { id: "6", name: "Luis Ramos", number: 8, position: "MED", status: "Activo", age: 27, matches: 8, goals: 4, yellows: 1, reds: 0 },
  { id: "7", name: "Roberto Silva", number: 10, position: "MED", status: "Sancionado", age: 30, matches: 7, goals: 5, yellows: 4, reds: 1 },
  { id: "8", name: "César Aliaga", number: 6, position: "MED", status: "Activo", age: 25, matches: 8, goals: 1, yellows: 2, reds: 0 },
  { id: "9", name: "Juan Pérez", number: 9, position: "DEL", status: "Activo", age: 26, matches: 8, goals: 12, yellows: 2, reds: 0 },
  { id: "10", name: "Iván Quispe", number: 11, position: "DEL", status: "Activo", age: 23, matches: 8, goals: 6, yellows: 1, reds: 0 },
  { id: "11", name: "Sebastián Vera", number: 7, position: "DEL", status: "Activo", age: 22, matches: 6, goals: 3, yellows: 0, reds: 0 },
  { id: "12", name: "Adrián Quintana", number: 14, position: "MED", status: "Activo", age: 28, matches: 5, goals: 0, yellows: 1, reds: 0 },
];

const positionStyles: Record<Position, string> = {
  POR: "bg-warning text-warning-foreground",
  DEF: "bg-foreground text-background",
  MED: "bg-primary text-primary-foreground",
  DEL: "bg-error text-on-error",
};

const statusStyles: Record<Status, string> = {
  Activo: "border-success/40 bg-success/10 text-success",
  Lesionado: "border-warning/40 bg-warning/10 text-warning",
  Sancionado: "border-error/40 bg-error-container text-on-error-container",
};

export function RosterExplorer() {
  const [search, setSearch] = useState("");
  const [position, setPosition] = useState<"all" | Position>("all");

  const filtered = useMemo(() => {
    return roster.filter((p) => {
      if (position !== "all" && p.position !== position) return false;
      if (search.trim()) {
        const q = search.trim().toLowerCase();
        if (
          !p.name.toLowerCase().includes(q) &&
          !String(p.number).includes(q)
        )
          return false;
      }
      return true;
    });
  }, [search, position]);

  const counts: Record<Position, number> = {
    POR: roster.filter((p) => p.position === "POR").length,
    DEF: roster.filter((p) => p.position === "DEF").length,
    MED: roster.filter((p) => p.position === "MED").length,
    DEL: roster.filter((p) => p.position === "DEL").length,
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Resumen plantel */}
      <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Bucket label="Porteros" count={counts.POR} accent="warning" />
        <Bucket label="Defensas" count={counts.DEF} />
        <Bucket label="Mediocampistas" count={counts.MED} accent="primary" />
        <Bucket label="Delanteros" count={counts.DEL} accent="error" />
      </section>

      {/* Toolbar */}
      <section className="flex flex-col gap-3 rounded-lg border border-outline-variant bg-surface-container-lowest p-4 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-on-surface-variant" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nombre o dorsal…"
            className="h-10 w-full rounded-sm border border-outline-variant bg-surface-container-low pl-9 pr-3 text-body-md text-on-surface placeholder:text-on-surface-variant/60 transition-colors hover:border-outline focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-ring"
          />
        </div>
        <div role="tablist" aria-label="Filtrar por posición" className="flex gap-1">
          {(["all", "POR", "DEF", "MED", "DEL"] as const).map((p) => {
            const active = position === p;
            const label = p === "all" ? "Todos" : p;
            return (
              <button
                key={p}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setPosition(p)}
                className={cn(
                  "rounded-sm border px-3 py-2 text-button transition-colors",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-foreground hover:text-on-surface"
                )}
              >
                {label}
              </button>
            );
          })}
        </div>
        <button
          type="button"
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-transparent bg-primary px-4 py-2 text-button text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <UserPlus className="size-4" />
          Añadir jugador
        </button>
      </section>

      {/* Tabla */}
      <section className="overflow-hidden rounded-lg border border-outline-variant bg-surface-container-lowest">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-left">
            <thead className="border-b border-outline-variant bg-surface-container-low text-label-md text-on-surface-variant">
              <tr>
                <th className="w-14 p-3 pl-4">#</th>
                <th className="p-3">Jugador</th>
                <th className="p-3">Pos.</th>
                <th className="p-3">Estado</th>
                <th className="p-3 text-center">Edad</th>
                <th className="p-3 text-center">PJ</th>
                <th className="p-3 text-center">G</th>
                <th className="p-3 text-center">TA</th>
                <th className="p-3 text-center">TR</th>
                <th className="w-12 p-3 pr-4" aria-label="Acciones" />
              </tr>
            </thead>
            <tbody className="text-body-md text-on-surface">
              {filtered.map((p, i) => (
                <tr
                  key={p.id}
                  className={cn(
                    "border-b border-outline-variant/40 transition-colors hover:bg-surface-container-low",
                    i % 2 === 1 && "bg-surface-container-low/40"
                  )}
                >
                  <td className="p-3 pl-4">
                    <span className="inline-flex size-9 items-center justify-center rounded-sm bg-foreground font-mono text-headline-sm text-background">
                      {p.number}
                    </span>
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <span className="flex size-8 items-center justify-center rounded-full bg-surface-container-high text-label-md text-on-surface">
                        {p.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                      <span className="font-bold">{p.name}</span>
                    </div>
                  </td>
                  <td className="p-3">
                    <span
                      className={cn(
                        "inline-block rounded-sm px-2 py-0.5 text-label-md",
                        positionStyles[p.position]
                      )}
                    >
                      {p.position}
                    </span>
                  </td>
                  <td className="p-3">
                    <span
                      className={cn(
                        "inline-block rounded-sm border px-2 py-0.5 text-label-md",
                        statusStyles[p.status]
                      )}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td className="p-3 text-center font-mono">{p.age}</td>
                  <td className="p-3 text-center font-mono">{p.matches}</td>
                  <td className="p-3 text-center font-mono font-bold text-on-surface">
                    {p.goals}
                  </td>
                  <td className="p-3 text-center">
                    <span
                      className={cn(
                        "inline-block min-w-6 rounded-sm px-1.5 font-mono",
                        p.yellows >= 4
                          ? "bg-warning text-warning-foreground"
                          : "bg-surface-container-high text-on-surface"
                      )}
                    >
                      {p.yellows}
                    </span>
                  </td>
                  <td className="p-3 text-center">
                    {p.reds > 0 ? (
                      <span className="inline-block min-w-6 rounded-sm bg-error px-1.5 font-mono text-on-error">
                        {p.reds}
                      </span>
                    ) : (
                      <span className="text-on-surface-variant">—</span>
                    )}
                  </td>
                  <td className="p-3 pr-4 text-right">
                    <button
                      type="button"
                      aria-label={`Más opciones para ${p.name}`}
                      className="rounded-sm p-2 text-on-surface-variant transition-colors hover:bg-surface-container-high hover:text-on-surface"
                    >
                      <MoreVertical className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={10} className="p-8 text-center text-on-surface-variant">
                    No hay jugadores que coincidan con el filtro.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function Bucket({
  label,
  count,
  accent,
}: {
  label: string;
  count: number;
  accent?: "primary" | "warning" | "error";
}) {
  const accentClass =
    accent === "primary"
      ? "text-primary"
      : accent === "warning"
      ? "text-warning"
      : accent === "error"
      ? "text-error"
      : "text-on-surface";
  return (
    <div className="rounded-lg border border-outline-variant bg-surface-container-lowest p-4">
      <p className="text-label-md text-on-surface-variant">{label}</p>
      <p className={cn("mt-1 text-display-lg", accentClass)}>{count}</p>
    </div>
  );
}
