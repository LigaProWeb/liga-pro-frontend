"use client";

import { Bell, HelpCircle } from "lucide-react";

export function CaptainTopAppBar() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-outline/30 bg-surface px-6">
      <div className="flex items-center gap-6">
        <span className="text-headline-sm font-black text-on-surface">
          LIGA PRO · CAPITÁN
        </span>
        <span className="hidden rounded-sm border border-primary/40 bg-primary-fixed px-2 py-1 text-label-md text-on-primary-fixed-variant md:inline-block">
          Liga Mayor Apertura · Fecha 8
        </span>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Notificaciones"
          className="relative rounded-sm p-2 text-secondary transition-all hover:bg-surface-container-high hover:text-on-surface"
        >
          <Bell className="size-5" />
          <span className="absolute right-1 top-1 size-2 rounded-full bg-primary" />
        </button>
        <button
          type="button"
          aria-label="Ayuda"
          className="rounded-sm p-2 text-secondary transition-all hover:bg-surface-container-high hover:text-on-surface"
        >
          <HelpCircle className="size-5" />
        </button>
        <div className="ml-2 size-8 overflow-hidden rounded-full border border-outline/30 bg-foreground text-background">
          <div className="flex size-full items-center justify-center text-label-md">
            MT
          </div>
        </div>
      </div>
    </header>
  );
}
