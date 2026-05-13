"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Gavel,
  Goal,
  LayoutDashboard,
  LogOut,
  Settings,
  Trophy,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
};

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Torneos", href: "/admin/torneos", icon: Trophy },
  { label: "Partidos", href: "/admin/partidos", icon: Goal },
  { label: "Equipos", href: "/admin/equipos", icon: Users },
  { label: "Sanciones", href: "/admin/sanciones", icon: Gavel },
  { label: "Configuración", href: "/admin/configuracion", icon: Settings },
];

export function AdminSidebar({ userName, userRole }: { userName: string; userRole: string }) {
  const pathname = usePathname();

  return (
    <nav className="fixed left-0 top-0 z-20 flex h-full w-[240px] flex-col bg-inverse-surface py-8 text-inverse-on-surface">
      <div className="mb-8 px-4">
        <h1 className="text-headline-md font-extrabold tracking-tight text-surface-bright">
          {userName}
        </h1>
        <p className="text-body-md font-normal text-surface-variant">{userRole}</p>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = pathname?.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-4 px-4 py-2 transition-colors duration-200",
                active
                  ? "border-l-4 border-surface-bright bg-primary font-bold text-on-primary-container"
                  : "text-surface-variant hover:bg-surface-variant/10 hover:text-surface-bright"
              )}
            >
              <Icon className="size-5 shrink-0" />
              <span className="text-button">{label}</span>
            </Link>
          );
        })}
      </div>

      <div className="mt-auto space-y-4 px-4">
        <button
          type="button"
          className="w-full rounded-sm border border-transparent bg-primary-container px-4 py-2 text-button text-on-primary-container transition-all hover:border-black"
        >
          Nueva temporada
        </button>
        <Link
          href="/login"
          className="mt-auto flex items-center gap-4 px-4 py-2 text-surface-variant transition-colors duration-200 hover:bg-surface-variant/10 hover:text-surface-bright"
        >
          <LogOut className="size-5 shrink-0" />
          <span className="text-button">Cerrar sesión</span>
        </Link>
      </div>
    </nav>
  );
}
