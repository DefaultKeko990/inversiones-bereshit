import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title:
    "Inversiones Bereshit | Reparación de Generadores Eléctricos y Maquinaria",
  description:
    "Especialistas en mantenimiento y reparación de generadores eléctricos, montacargas, sistemas hidráulicos, neumáticos, hidrostáticos, programación de ECU, cromo duro y repuestos en Venezuela.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#0F1115] text-zinc-100 antialiased selection:bg-[#F5B800] selection:text-black`}
      >
        <AnalyticsScripts />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
