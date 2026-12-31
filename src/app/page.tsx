import Link from "next/link";
import {
  Zap,
  Truck,
  Cog,
  Wind,
  Cpu,
  Wrench,
  ShieldCheck,
  PhoneCall,
  ArrowUpRight,
  MapPin,
} from "lucide-react";
import { MEDIA_ASSETS } from "@/lib/media";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { FeaturedMachinery } from "@/components/FeaturedMachinery";

export const dynamic = "force-dynamic";

const SPECIALTIES = [
  {
    title: "Generadores y Plantas Eléctricas",
    badge: "Enfoque Principal",
    description:
      "Diagnóstico, mantenimiento preventivo y correctivo, tableros, transferencia y puesta a punto para operación continua.",
    image: MEDIA_ASSETS.services.generators,
    waMessage:
      "Hola Inversiones Bereshit, necesito cotizar servicio o diagnóstico para un generador / planta eléctrica.",
    icon: Zap,
  },
  {
    title: "Sistemas Hidráulicos",
    badge: "Alta Presión",
    description:
      "Reparación y reconstrucción de cilindros, bombas, válvulas, mangueras y circuitos hidráulicos en maquinaria pesada.",
    image: MEDIA_ASSETS.services.hydraulics,
    waMessage:
      "Hola Inversiones Bereshit, requiero revisión o reparación de un sistema hidráulico.",
    icon: Cog,
  },
  {
    title: "Sistemas Neumáticos e Hidrostáticos",
    badge: "Transmisión y Control",
    description:
      "Mantenimiento y ajuste de transmisiones hidrostáticas y líneas neumáticas industriales para evitar paradas críticas.",
    image: MEDIA_ASSETS.services.pneumaticsHydrostatics,
    waMessage:
      "Hola Inversiones Bereshit, necesito asistencia técnica en sistemas neumáticos o hidrostáticos.",
    icon: Wind,
  },
  {
    title: "Montacargas",
    badge: "Flota y Carga",
    description:
      "Servicio mecánico, hidráulico y operativo para montacargas industriales en almacenes, plantas y patios de carga.",
    image: MEDIA_ASSETS.services.forklifts,
    waMessage:
      "Hola Inversiones Bereshit, necesito cotizar servicio o reparación para un montacargas.",
    icon: Truck,
  },
  {
    title: "Parte Eléctrica y Programación de ECU",
    badge: "Diagnóstico Electrónico",
    description:
      "Revisión de arneses, sensores, controladores, alternadores y programación/diagnóstico de ECU en motores y equipos.",
    image: MEDIA_ASSETS.services.electricalEcu,
    waMessage:
      "Hola Inversiones Bereshit, necesito diagnóstico eléctrico o programación de ECU.",
    icon: Cpu,
  },
  {
    title: "Cromo Duro y Suministro de Repuestos",
    badge: "Recuperación y Partes",
    description:
      "Rectificado y recubrimiento en cromo duro para vástagos y componentes críticos, además de repuestos para tus equipos.",
    image: MEDIA_ASSETS.services.hardChromeParts,
    waMessage:
      "Hola Inversiones Bereshit, quiero consultar disponibilidad de repuestos o servicio de cromo duro.",
    icon: Wrench,
  },
];

const BRANDS = [
  "Cummins",
  "Caterpillar",
  "Perkins",
  "Volvo Penta",
  "Iveco",
  "Isuzu",
];

export default function HomePage() {
  const generalWaUrl = buildWhatsAppUrl(
    "Hola Inversiones Bereshit, quiero solicitar una cotización técnica.",
  );

  return (
    <div>
      {/* Hero principal */}
      <section className="relative overflow-hidden border-b border-zinc-800">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:py-20">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#F5B800]/40 bg-[#F5B800]/10 px-3.5 py-1 text-xs font-semibold text-[#F5B800]">
              <Zap className="h-3.5 w-3.5" />
              <span>Especialistas en Generadores Eléctricos y Maquinaria</span>
            </div>

            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.08]">
              Reparación de{" "}
              <span className="text-[#F5B800]">Generadores Eléctricos</span> y
              Sistemas Industriales
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Atención técnica en generadores y plantas eléctricas, montacargas,
              sistemas hidráulicos, neumáticos e hidrostáticos, parte eléctrica,
              programación de ECU, cromo duro y suministro de repuestos.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={generalWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F5B800] px-6 py-3.5 text-sm font-extrabold text-black transition hover:bg-[#ffca28]"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Hablar con un especialista por WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <Link
                href="/servicios"
                className="inline-flex items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 px-5 py-3.5 text-sm font-semibold text-zinc-100 transition hover:border-[#F5B800] hover:text-[#F5B800]"
              >
                Ver detalle de servicios
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#F5B800]" />
                Gran Caracas, Guarenas-Guatire y cobertura nacional
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F5B800]" />
                Respuesta directa por WhatsApp (+58 412-8597112)
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#181B20] shadow-2xl">
              <img
                src={MEDIA_ASSETS.heroGenerator}
                alt="Generador eléctrico industrial atendido por Inversiones Bereshit"
                className="h-64 w-full object-cover sm:h-80"
              />
              <div className="border-t border-zinc-800 p-4">
                <p className="text-xs font-bold tracking-wider text-[#F5B800] uppercase">
                  Prioridad Operativa
                </p>
                <p className="mt-1 text-sm text-zinc-200">
                  Diagnóstico y soporte para plantas eléctricas, equipos
                  críticos y flotas en operación.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Franja de marcas */}
      <section className="border-b border-zinc-800 bg-[#14171D]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="mb-4 text-center text-xs font-bold tracking-widest text-zinc-400 uppercase">
            Soporte técnico y repuestos para marcas y plataformas industriales
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {BRANDS.map((brand) => (
              <div
                key={brand}
                className="flex items-center justify-center rounded-md border border-zinc-800 bg-[#0F1115] px-4 py-3 text-sm font-bold tracking-wide text-zinc-200"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Maquinaria destacada en vivo desde Supabase */}
      <FeaturedMachinery />

      {/* Servicios y especialidades */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-widest text-[#F5B800] uppercase">
              Capacidades Técnicas
            </span>
            <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
              Todo lo que resolvemos para mantener tu operación activa
            </h2>
          </div>
          <Link
            href="/servicios"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F5B800] hover:underline"
          >
            <span>Explorar alcances técnicos</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SPECIALTIES.map((item) => {
            const Icon = item.icon;
            const itemWaUrl = buildWhatsAppUrl(item.waMessage);

            return (
              <article
                key={item.title}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-[#181B20] transition hover:border-[#F5B800]/60"
              >
                <div>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-44 w-full border-b border-zinc-800 object-cover"
                  />
                  <div className="p-5">
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded bg-[#F5B800]/15 px-2.5 py-1 text-[11px] font-bold text-[#F5B800]">
                        <Icon className="h-3.5 w-3.5" />
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-zinc-800/90 px-5 py-4">
                  <a
                    href={itemWaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F5B800] px-4 py-2.5 text-xs font-extrabold text-black transition hover:bg-[#ffca28]"
                  >
                    <span>Cotizar por WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Respaldo y cierre de captación */}
      <section className="border-t border-zinc-800 bg-[#14171D] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 rounded-2xl border border-[#F5B800]/30 bg-[#181B20] p-6 sm:p-10 md:flex-row md:items-center">
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold text-white sm:text-2xl">
              ¿Necesitas diagnóstico o cotización inmediata?
            </h2>
            <p className="max-w-xl text-sm text-zinc-300">
              Escríbenos directamente a WhatsApp con el modelo o falla de tu
              generador, montacargas o sistema hidráulico/eléctrico para atender
              tu caso.
            </p>
          </div>
          <a
            href={generalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#F5B800] px-6 py-3.5 text-sm font-extrabold text-black transition hover:bg-[#ffca28]"
          >
            <PhoneCall className="h-4 w-4" />
            <span>+58 412-8597112</span>
          </a>
        </div>
      </section>
    </div>
  );
}
