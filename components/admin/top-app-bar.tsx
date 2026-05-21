"use client";

import { Bell, HelpCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Resumen", href: "/admin/dashboard" },
  { label: "Reportes", href: "/admin/reportes" },
  { label: "Media", href: "/admin/media" },
];

export function AdminTopAppBar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-outline/30 bg-surface px-6">
      <div className="flex items-center gap-8">
        <Link
          href="/admin/dashboard"
          className="text-headline-sm font-black text-on-surface transition-colors hover:text-primary"
        >
          LIGA PRO · ORGANIZADOR
        </Link>
        <nav className="hidden h-full items-center gap-6 md:flex">
          {tabs.map((tab) => {
            const active = pathname === tab.href;
            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  "flex h-full items-center pb-1 text-button transition-colors",
                  active
                    ? "border-b-2 border-primary text-primary"
                    : "text-secondary hover:text-on-surface"
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Notificaciones"
          className="rounded-sm p-2 text-secondary transition-all hover:bg-surface-container-high hover:text-on-surface"
        >
          <Bell className="size-5" />
        </button>
        <button
          type="button"
          aria-label="Ayuda"
          className="rounded-sm p-2 text-secondary transition-all hover:bg-surface-container-high hover:text-on-surface"
        >
          <HelpCircle className="size-5" />
        </button>
        <Link
          href="/admin/equipos"
          className="hidden rounded-sm border-2 border-black bg-transparent px-4 py-2 text-button text-black transition-colors hover:bg-black hover:text-white md:inline-block"
        >
          Ver equipos
        </Link>
        <Link
          href="/admin/torneos/nuevo"
          className="rounded-sm border border-transparent bg-primary-container px-4 py-2 text-button text-on-primary-container transition-colors hover:border-black"
        >
          Crear torneo
        </Link>
        <Link
          href="/admin/configuracion"
          aria-label="Cuenta"
          className="ml-2 size-8 overflow-hidden rounded-full border border-outline/30 bg-foreground text-background transition-transform hover:scale-110"
        >
          <span className="flex size-full items-center justify-center text-label-md">
            MM
          </span>
        </Link>
      </div>
    </header>
  );
}
