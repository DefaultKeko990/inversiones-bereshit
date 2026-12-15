import Link from "next/link";
import { PhoneCall } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const generalWaUrl = buildWhatsAppUrl(
    "Hola Inversiones Bereshit, quiero solicitar una cotización técnica.",
  );

  return (
    <>
      <footer className="border-t border-zinc-800 bg-[#0F1115] py-10 text-xs text-zinc-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="text-center sm:text-left">
            <p className="font-bold text-zinc-200">Inversiones Bereshit</p>
            <p className="mt-1">
              Generadores eléctricos, montacargas, hidráulica, neumática,
              electrónica/ECU, cromo duro y repuestos.
            </p>
            <p className="mt-1 text-zinc-500">
              © {new Date().getFullYear()} Inversiones Bereshit. Todos los
              derechos reservados.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link href="/servicios" className="transition hover:text-[#F5B800]">
              Servicios
            </Link>
            <Link href="/repuestos" className="transition hover:text-[#F5B800]">
              Repuestos
            </Link>
            <Link href="/contacto" className="transition hover:text-[#F5B800]">
              Contacto
            </Link>
            <a
              href="https://www.instagram.com/inversiones.bereshit"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#F5B800]"
            >
              Instagram (@inversiones.bereshit)
            </a>
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#F5B800]"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href={generalWaUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Cotizar por WhatsApp con Inversiones Bereshit"
        className="fixed right-5 bottom-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#F5B800] px-4 py-3 text-xs font-extrabold text-black shadow-xl transition hover:bg-[#ffca28] sm:text-sm"
      >
        <PhoneCall className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </>
  );
}
