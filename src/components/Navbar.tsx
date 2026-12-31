import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { MEDIA_ASSETS } from "@/lib/media";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Navbar() {
  const generalWaUrl = buildWhatsAppUrl(
    "Hola Inversiones Bereshit, quiero solicitar una cotización técnica.",
  );

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-800/90 bg-[#0F1115]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3">
          <img
            src={MEDIA_ASSETS.logo}
            alt="Inversiones Bereshit"
            className="h-9 w-9 rounded border border-zinc-800 bg-zinc-900 object-contain p-1"
          />
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-wide text-white uppercase">
              Inversiones Bereshit
            </span>
            <span className="block text-[11px] font-medium text-[#F5B800]">
              Generadores · Hidráulica · Maquinaria
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-300 md:flex">
          <Link href="/" className="transition hover:text-[#F5B800]">
            Inicio
          </Link>
          <Link href="/servicios" className="transition hover:text-[#F5B800]">
            Servicios
          </Link>
          <Link href="/maquinaria" className="transition hover:text-[#F5B800]">
            Maquinaria
          </Link>
          <Link href="/repuestos" className="transition hover:text-[#F5B800]">
            Repuestos
          </Link>
          <Link href="/contacto" className="transition hover:text-[#F5B800]">
            Contacto
          </Link>
        </nav>

        <a
          href={generalWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-md bg-[#F5B800] px-3.5 py-2 text-xs font-bold text-black transition hover:bg-[#ffca28] sm:text-sm"
        >
          <PhoneCall className="h-4 w-4" />
          <span>Cotizar por WhatsApp</span>
        </a>
      </div>

      {/* Navegación móvil rápida */}
      <nav className="flex items-center justify-around border-t border-zinc-800/80 bg-[#0F1115] px-2 py-2 text-xs font-semibold text-zinc-300 md:hidden">
        <Link href="/" className="hover:text-[#F5B800]">
          Inicio
        </Link>
        <Link href="/servicios" className="hover:text-[#F5B800]">
          Servicios
        </Link>
        <Link href="/maquinaria" className="hover:text-[#F5B800]">
          Maquinaria
        </Link>
        <Link href="/repuestos" className="hover:text-[#F5B800]">
          Repuestos
        </Link>
        <Link href="/contacto" className="hover:text-[#F5B800]">
          Contacto
        </Link>
      </nav>
    </header>
  );
}
