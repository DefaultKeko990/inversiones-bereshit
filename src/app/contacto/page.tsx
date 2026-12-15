import type { Metadata } from "next";
import { PhoneCall, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contacto y Cotizaciones | Inversiones Bereshit",
  description:
    "Solicita cotización o diagnóstico técnico para generadores eléctricos, montacargas, sistemas hidráulicos, neumáticos, hidrostáticos, programación de ECU, cromo duro y repuestos.",
};

export default function ContactoPage() {
  const directWaUrl = buildWhatsAppUrl(
    "Hola Inversiones Bereshit, necesito atención técnica o cotización inmediata.",
  );

  return (
    <div className="min-h-screen bg-[#0F1115] text-zinc-100">
      {/* Encabezado */}
      <section className="border-b border-zinc-800 bg-[#14171D]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block rounded bg-[#F5B800]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#F5B800] uppercase">
              Atención Comercial y Técnica
            </span>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              Hablemos sobre tu equipo o requerimiento
            </h1>
            <p className="text-base leading-relaxed text-zinc-300">
              Coordina diagnósticos, mantenimientos, reparaciones o suministro
              de repuestos en Gran Caracas, Guarenas-Guatire y a nivel nacional.
            </p>
          </div>
        </div>
      </section>

      {/* Contenido principal: info directa + formulario */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Columna izquierda: canales y cobertura */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-zinc-800 bg-[#181B20] p-6">
              <h2 className="text-lg font-extrabold text-white">
                Canales Directos
              </h2>

              <div className="mt-5 space-y-4 text-sm">
                <a
                  href={directWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-xl border border-[#F5B800]/30 bg-[#0F1115] p-4 transition hover:border-[#F5B800]"
                >
                  <PhoneCall className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B800]" />
                  <div className="flex-1">
                    <span className="block text-xs font-bold tracking-wider text-[#F5B800] uppercase">
                      WhatsApp Principal
                    </span>
                    <span className="mt-0.5 block text-base font-extrabold text-white">
                      +58 412-8597112
                    </span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs text-zinc-300">
                      Abrir chat directo{" "}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-zinc-800 bg-[#0F1115] p-4">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B800]" />
                  <div>
                    <span className="block text-xs font-bold tracking-wider text-zinc-400 uppercase">
                      Cobertura Operativa
                    </span>
                    <p className="mt-1 text-sm text-zinc-200">
                      Gran Caracas, Guarenas-Guatire y atención a nivel nacional
                      según requerimiento y proyecto.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 rounded-xl border border-zinc-800 bg-[#0F1115] p-4">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B800]" />
                  <div>
                    <span className="block text-xs font-bold tracking-wider text-zinc-400 uppercase">
                      Respuesta y Coordinación
                    </span>
                    <p className="mt-1 text-sm text-zinc-200">
                      Atención comercial y evaluación técnica con seguimiento
                      directo por WhatsApp.
                    </p>
                  </div>
                </div>

                <a
                  href="https://www.instagram.com/inversiones.bereshit"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 rounded-xl border border-zinc-800 bg-[#0F1115] p-4 transition hover:border-[#F5B800]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B800]"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <div>
                    <span className="block text-xs font-bold tracking-wider text-zinc-400 uppercase">
                      Redes Sociales
                    </span>
                    <span className="mt-0.5 block font-semibold text-zinc-100">
                      @inversiones.bereshit
                    </span>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Columna derecha: formulario */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
