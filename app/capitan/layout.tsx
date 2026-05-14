import { CaptainSidebar } from "@/components/captain/sidebar";
import { CaptainTopAppBar } from "@/components/captain/top-app-bar";

export default function CaptainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-surface-bright text-on-surface">
      <CaptainSidebar teamName="Atlético FC" captainName="Miguel Torres" />
      <div className="ml-[240px] flex min-h-screen flex-1 flex-col">
        <CaptainTopAppBar />
        <main className="mx-auto w-full max-w-[1280px] flex-1 p-6 md:p-8 lg:p-12">
          {children}
        </main>
      </div>
    </div>
  );
}
