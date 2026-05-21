import { AdminSidebar } from "@/components/admin/sidebar";
import { AdminTopAppBar } from "@/components/admin/top-app-bar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-surface-bright text-on-surface">
      <AdminSidebar userName="Mauricio Medina" userRole="Organizador" />
      <div className="ml-[240px] flex min-h-screen flex-1 flex-col">
        <AdminTopAppBar />
        <main className="mx-auto w-full max-w-[1280px] flex-1 p-6 md:p-8 lg:p-12">
          {children}
        </main>
      </div>
    </div>
  );
}
