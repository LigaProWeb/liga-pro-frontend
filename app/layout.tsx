import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Liga Amateur Pro",
  description: "Base técnica con Next.js, Tailwind v4 y shadcn/ui",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
