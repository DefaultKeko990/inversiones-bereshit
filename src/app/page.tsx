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
    <div className="min-h-screen bg-[#0F1115] text-zinc-100 selection:bg-[#F5B800] selection:text-black">
      {/* Barra superior */}
      <header className="sticky top-0 z-40 border-b border-zinc-800/90 bg-[#0F1115]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <img
              src={MEDIA_ASSETS.logo}
              alt="Inversiones Bereshit"
              className="h-9 w-9 rounded object-contain bg-zinc-900 p-1 border border-zinc-800"
            />
            <div className="leading-tight">
              <span className="block text-sm font-extrabold tracking-wide text-white uppercase">
                Inversiones Bereshit
              </span>
              <span className="block text-[11px] font-medium text-[#F5B800]">
                Generadores · Hidráulica · Maquinaria
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-300 md:flex">
            <a href="#servicios" className="hover:text-[#F5B800] transition">
              Servicios
            </a>
            <a href="#marcas" className="hover:text-[#F5B800] transition">
              Marcas
            </a>
            <a href="#respaldo" className="hover:text-[#F5B800] transition">
              Respaldo
            </a>
          </nav>

          <a
            href={generalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#F5B800] px-3.5 py-2 text-xs sm:text-sm font-bold text-black hover:bg-[#ffca28] transition"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Cotizar por WhatsApp</span>
          </a>
        </div>
      </header>

      {/* Hero principal */}
      <section
        id="top"
        className="relative overflow-hidden border-b border-zinc-800"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-20 lg:px-8">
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
                className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F5B800] px-6 py-3.5 text-sm font-extrabold text-black hover:bg-[#ffca28] transition"
              >
                <PhoneCall className="h-4 w-4" />
                <span>Hablar con un especialista por WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>

              <a
                href="#servicios"
                className="inline-flex items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 px-5 py-3.5 text-sm font-semibold text-zinc-100 hover:border-[#F5B800] hover:text-[#F5B800] transition"
              >
                Ver todas las especialidades
              </a>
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
                <p className="text-xs font-bold uppercase tracking-wider text-[#F5B800]">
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
      <section id="marcas" className="border-b border-zinc-800 bg-[#14171D]">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="mb-4 text-center text-xs font-bold uppercase tracking-widest text-zinc-400">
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

      {/* Servicios y especialidades */}
      <section
        id="servicios"
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="mb-10 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#F5B800]">
            Capacidades Técnicas
          </span>
          <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-4xl">
            Todo lo que resolvemos para mantener tu operación activa
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
            Desde generadores eléctricos como eje principal hasta sistemas
            hidráulicos, neumáticos, hidrostáticos, montacargas,
            electrónica/ECU, cromo duro y repuestos.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SPECIALTIES.map((item) => {
            const Icon = item.icon;
            const itemWaUrl = buildWhatsAppUrl(item.waMessage);

            return (
              <article
                key={item.title}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-[#181B20] hover:border-[#F5B800]/60 transition"
              >
                <div>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-44 w-full object-cover border-b border-zinc-800"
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
                    className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F5B800] px-4 py-2.5 text-xs font-extrabold text-black hover:bg-[#ffca28] transition"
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
      <section
        id="respaldo"
        className="border-t border-zinc-800 bg-[#14171D] px-4 py-14 sm:px-6 lg:px-8"
      >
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
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#F5B800] px-6 py-3.5 text-sm font-extrabold text-black hover:bg-[#ffca28] transition"
          >
            <PhoneCall className="h-4 w-4" />
            <span>+58 412-8597112</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-800 bg-[#0F1115] py-8 text-xs text-zinc-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} Inversiones Bereshit. Todos los
            derechos reservados.
          </p>
          <div className="flex items-center gap-5">
            <a
              href="https://www.instagram.com/inversiones.bereshit"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5B800] transition"
            >
              Instagram (@inversiones.bereshit)
            </a>
            <a
              href={generalWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#F5B800] transition"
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
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#F5B800] px-4 py-3 text-xs sm:text-sm font-extrabold text-black shadow-xl hover:bg-[#ffca28] transition"
      >
        <PhoneCall className="h-4 w-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
