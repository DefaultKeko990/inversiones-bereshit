import type { Metadata } from "next";
import Link from "next/link";
import {
  Zap,
  Cog,
  Wind,
  Truck,
  Cpu,
  Wrench,
  CheckCircle2,
  PhoneCall,
  ArrowUpRight,
} from "lucide-react";
import { MEDIA_ASSETS } from "@/lib/media";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Servicios Técnicos | Inversiones Bereshit",
  description:
    "Detalle de servicios industriales: generadores y plantas eléctricas, sistemas hidráulicos, neumáticos e hidrostáticos, montacargas, parte eléctrica, programación de ECU, cromo duro y repuestos.",
};

const SERVICE_SECTIONS = [
  {
    id: "generadores",
    badge: "Especialidad Principal",
    title: "Generadores y Plantas Eléctricas",
    summary:
      "Atención integral para grupos electrógenos industriales y comerciales, asegurando respaldo energético confiable y reducción de paradas no programadas.",
    image: MEDIA_ASSETS.services.generators,
    icon: Zap,
    deliverables: [
      "Mantenimiento preventivo y correctivo en sitio o taller",
      "Diagnóstico y reparación de motores diésel (Cummins, Caterpillar, Perkins, Volvo Penta)",
      "Revisión de alternadores, reguladores de voltaje (AVR) y paneles de control",
      "Mantenimiento y pruebas de tableros de transferencia automática (ATS)",
      "Overhaul de motor y pruebas de carga",
    ],
    waMessage:
      "Hola Inversiones Bereshit, solicito información y cotización para servicio de generadores / plantas eléctricas.",
  },
  {
    id: "hidraulica",
    badge: "Potencia Fluida",
    title: "Sistemas Hidráulicos",
    summary:
      "Diagnóstico, reparación y reconstrucción de componentes hidráulicos de alta presión para maquinaria pesada, transporte e industria.",
    image: MEDIA_ASSETS.services.hydraulics,
    icon: Cog,
    deliverables: [
      "Desarme, evaluación y reconstrucción de cilindros hidráulicos",
      "Reparación y banco de prueba de bombas y motores hidráulicos",
      "Calibración y mantenimiento de válvulas direccionales y proporcionales",
      "Sustitución de sellos, empaques, mangueras y conexiones de alta presión",
      "Limpieza y control de contaminación en circuitos hidráulicos",
    ],
    waMessage:
      "Hola Inversiones Bereshit, necesito cotizar reparación o mantenimiento de un sistema hidráulico.",
  },
  {
    id: "neumatica-hidrostatica",
    badge: "Transmisión y Control",
    title: "Sistemas Neumáticos e Hidrostáticos",
    summary:
      "Intervención especializada en transmisiones hidrostáticas de maquinaria móvil y líneas neumáticas de control y accionamiento.",
    image: MEDIA_ASSETS.services.pneumaticsHydrostatics,
    icon: Wind,
    deliverables: [
      "Diagnóstico de pérdida de tracción o presión en transmisiones hidrostáticas",
      "Ajuste y reparación de bombas y motores hidrostáticos de circuito cerrado",
      "Revisión de válvulas neumáticas, actuadores, compresores y líneas de aire",
      "Detección de fugas, caídas de presión y fallas de respuesta",
    ],
    waMessage:
      "Hola Inversiones Bereshit, requiero soporte técnico en un sistema neumático o hidrostático.",
  },
  {
    id: "montacargas",
    badge: "Logística y Almacén",
    title: "Mantenimiento y Reparación de Montacargas",
    summary:
      "Soporte técnico para mantener operativos tus equipos de manejo de carga en centros de distribución, fábricas y patios.",
    image: MEDIA_ASSETS.services.forklifts,
    icon: Truck,
    deliverables: [
      "Mantenimiento preventivo programado por horas de operación",
      "Reparación de mástil, cadenas, cilindros de levante e inclinación",
      "Servicio a motores diésel, gas y sistemas de transmisión",
      "Revisión de frenos, dirección, sistema eléctrico y seguridad operativa",
    ],
    waMessage:
      "Hola Inversiones Bereshit, necesito cotizar servicio técnico para montacargas.",
  },
  {
    id: "electricidad-ecu",
    badge: "Electrónica Industrial",
    title: "Parte Eléctrica y Programación de ECU",
    summary:
      "Diagnóstico computarizado y solución de fallas eléctricas y electrónicas en motores y maquinaria moderna.",
    image: MEDIA_ASSETS.services.electricalEcu,
    icon: Cpu,
    deliverables: [
      "Escaneo de códigos de falla y diagnóstico electrónico en campo",
      "Programación, calibración y configuración de módulos ECU",
      "Reparación y fabricación de arneses eléctricos industriales",
      "Diagnóstico de sensores, actuadores, motores de arranque y alternadores",
    ],
    waMessage:
      "Hola Inversiones Bereshit, necesito diagnóstico eléctrico o programación de ECU para un equipo.",
  },
  {
    id: "cromo-duro-repuestos",
    badge: "Recuperación y Suministro",
    title: "Cromo Duro y Suministro de Repuestos",
    summary:
      "Recuperación dimensional de piezas sometidas a desgaste severo y abastecimiento de repuestos para reducir tiempos de espera.",
    image: MEDIA_ASSETS.services.hardChromeParts,
    icon: Wrench,
    deliverables: [
      "Rectificado y aplicación de cromo duro industrial en vástagos y ejes",
      "Recuperación de superficies desgastadas con tolerancias precisas",
      "Suministro de repuestos para motores Cummins, Caterpillar, Perkins, Volvo Penta e Isuzu",
      "Componentes hidráulicos, filtros, sellos y partes eléctricas bajo requerimiento",
    ],
    waMessage:
      "Hola Inversiones Bereshit, quiero consultar por servicio de cromo duro o cotizar repuestos.",
  },
];

export default function ServiciosPage() {
  const generalWaUrl = buildWhatsAppUrl(
    "Hola Inversiones Bereshit, vengo de la sección de Servicios y necesito una cotización.",
  );

  return (
    <div className="min-h-screen bg-[#0F1115] text-zinc-100">
      {/* Encabezado de página */}
      <section className="border-b border-zinc-800 bg-[#14171D]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-block rounded bg-[#F5B800]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#F5B800] uppercase">
              Portafolio Técnico
            </span>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              Servicios Especializados de Mantenimiento y Reparación
            </h1>
            <p className="text-base leading-relaxed text-zinc-300">
              Cubrimos desde plantas eléctricas y generadores hasta sistemas
              hidráulicos, neumáticos, hidrostáticos, montacargas, electrónica
              de motor (ECU), cromo duro y repuestos en Gran Caracas,
              Guarenas-Guatire y a nivel nacional.
            </p>
          </div>

          {/* Índices rápidos por especialidad */}
          <div className="mt-8 flex flex-wrap gap-2">
            {SERVICE_SECTIONS.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-1.5 text-xs font-semibold text-zinc-200 transition hover:border-[#F5B800] hover:text-[#F5B800]"
              >
                {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Bloques detallados por servicio */}
      <section className="mx-auto max-w-7xl space-y-12 px-4 py-14 sm:px-6 lg:px-8">
        {SERVICE_SECTIONS.map((service, index) => {
          const Icon = service.icon;
          const waUrl = buildWhatsAppUrl(service.waMessage);
          const isReversed = index % 2 === 1;

          return (
            <article
              key={service.id}
              id={service.id}
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-zinc-800 bg-[#181B20]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                <div
                  className={`lg:col-span-5 ${isReversed ? "lg:order-2" : ""}`}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-64 w-full object-cover lg:h-full"
                  />
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded bg-[#F5B800]/15 px-2.5 py-1 text-xs font-bold text-[#F5B800]">
                      <Icon className="h-3.5 w-3.5" />
                      {service.badge}
                    </span>

                    <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                      {service.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5">
                      {service.deliverables.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-zinc-200"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B800]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-zinc-800 pt-5">
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md bg-[#F5B800] px-5 py-2.5 text-xs font-extrabold text-black transition hover:bg-[#ffca28] sm:text-sm"
                    >
                      <PhoneCall className="h-4 w-4" />
                      <span>Solicitar cotización por WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>

                    <Link
                      href="/contacto"
                      className="inline-flex items-center rounded-md border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition hover:border-[#F5B800] hover:text-[#F5B800] sm:text-sm"
                    >
                      Agendar inspección técnica
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Banner de cierre */}
      <section className="border-t border-zinc-800 bg-[#14171D] px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-6 rounded-2xl border border-[#F5B800]/30 bg-[#181B20] p-6 sm:p-10 md:flex-row md:items-center">
          <div className="space-y-2">
            <h2 className="text-xl font-extrabold text-white sm:text-2xl">
              ¿Tu equipo requiere atención urgente en planta o taller?
            </h2>
            <p className="max-w-xl text-sm text-zinc-300">
              Envíanos marca, modelo y descripción de la falla por WhatsApp para
              coordinar diagnóstico o suministro de repuestos.
            </p>
          </div>
          <a
            href={generalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#F5B800] px-6 py-3.5 text-sm font-extrabold text-black transition hover:bg-[#ffca28]"
          >
            <PhoneCall className="h-4 w-4" />
            <span>Escribir al +58 412-8597112</span>
          </a>
        </div>
      </section>
    </div>
  );
}
