import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Calendar,
  Gauge,
  MapPin,
  ShieldCheck,
  Tag,
  CheckCircle2,
} from "lucide-react";
import {
  fetchLiveMachineryBySlug,
  formatMachineryPrice,
} from "@/lib/machinery";

export const dynamic = "force-dynamic";

interface MachineryDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: MachineryDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = await fetchLiveMachineryBySlug(slug);

  if (!item) {
    return { title: "Equipo no encontrado | Inversiones Bereshit" };
  }

  return {
    title: `${item.title} | Inversiones Bereshit`,
    description: item.shortDescription || item.description,
  };
}

export default async function MachineryDetailPage({
  params,
}: MachineryDetailPageProps) {
  const { slug } = await params;
  const item = await fetchLiveMachineryBySlug(slug);

  if (!item) {
    notFound();
  }

  const cover = item.images[0] || "/images/placeholder-part.jpg";
  const whatsappText = encodeURIComponent(
    `Hola Inversiones Bereshit, quiero cotizar el equipo ${item.title} (${item.code}) - ${formatMachineryPrice(item.priceUsd)}.`,
  );
  const whatsappUrl = `https://wa.me/584120000000?text=${whatsappText}`;

  return (
    <div className="min-h-screen bg-[#0F1115] text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <Link
            href="/maquinaria"
            className="inline-flex items-center gap-2 text-xs font-bold text-zinc-400 transition hover:text-[#F5B800]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver a maquinaria en venta</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#181B20]">
              <img
                src={cover}
                alt={item.title}
                className="h-80 w-full object-cover sm:h-[420px]"
              />
            </div>

            {item.images.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {item.images.map((imgUrl, idx) => (
                  <div
                    key={imgUrl + idx}
                    className="overflow-hidden rounded-lg border border-zinc-800 bg-[#181B20]"
                  >
                    <img
                      src={imgUrl}
                      alt={`${item.title} - foto ${idx + 1}`}
                      className="h-24 w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-zinc-800 bg-[#181B20] p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1 rounded bg-[#F5B800]/15 px-2.5 py-1 text-[#F5B800]">
                  <Tag className="h-3.5 w-3.5" />
                  {item.category}
                </span>
                <span className="rounded border border-zinc-700 bg-[#0F1115] px-2.5 py-1 font-mono text-zinc-300">
                  {item.code}
                </span>
                <span
                  className={`rounded px-2.5 py-1 ${
                    item.status === "Disponible"
                      ? "bg-emerald-500 text-black"
                      : item.status === "Reservado"
                        ? "bg-[#F5B800] text-black"
                        : "bg-zinc-700 text-zinc-200"
                  }`}
                >
                  {item.status}
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-black text-white sm:text-3xl">
                {item.title}
              </h1>

              <div className="mt-5 flex flex-wrap items-baseline justify-between gap-4 border-y border-zinc-800 py-4">
                <div>
                  <span className="block text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                    Precio de referencia
                  </span>
                  <span className="text-3xl font-black text-[#F5B800] sm:text-4xl">
                    {formatMachineryPrice(item.priceUsd)}
                  </span>
                </div>
                <div className="text-xs text-zinc-300">
                  <span className="block font-bold text-white">
                    {item.brand} {item.model}
                  </span>
                  <span className="text-zinc-400">{item.condition}</span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                {item.description || item.shortDescription}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
                <div className="rounded-lg border border-zinc-800 bg-[#0F1115] p-3">
                  <span className="flex items-center gap-1.5 text-zinc-400">
                    <Calendar className="h-3.5 w-3.5 text-[#F5B800]" />
                    Año
                  </span>
                  <span className="mt-1 block font-bold text-white">
                    {item.year ?? "Consultar"}
                  </span>
                </div>
                <div className="rounded-lg border border-zinc-800 bg-[#0F1115] p-3">
                  <span className="flex items-center gap-1.5 text-zinc-400">
                    <Gauge className="h-3.5 w-3.5 text-[#F5B800]" />
                    Horómetro
                  </span>
                  <span className="mt-1 block font-bold text-white">
                    {item.hours ? `${item.hours} horas` : "Consultar"}
                  </span>
                </div>
                <div className="rounded-lg border border-zinc-800 bg-[#0F1115] p-3">
                  <span className="flex items-center gap-1.5 text-zinc-400">
                    <MapPin className="h-3.5 w-3.5 text-[#F5B800]" />
                    Ubicación
                  </span>
                  <span className="mt-1 block font-bold text-white">
                    {item.location}
                  </span>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl bg-[#F5B800] px-5 py-3.5 text-center text-sm font-black text-black transition hover:bg-[#ffca28]"
                >
                  Cotizar por WhatsApp
                </a>
                <Link
                  href="/contacto"
                  className="rounded-xl border border-zinc-700 bg-[#0F1115] px-5 py-3.5 text-center text-sm font-bold text-white transition hover:border-[#F5B800]"
                >
                  Formulario formal
                </Link>
              </div>
            </div>

            {item.specs.length > 0 && (
              <div className="rounded-2xl border border-zinc-800 bg-[#181B20] p-6">
                <h2 className="flex items-center gap-2 text-base font-extrabold text-white">
                  <ShieldCheck className="h-4 w-4 text-[#F5B800]" />
                  Especificaciones Técnicas
                </h2>
                <dl className="mt-4 divide-y divide-zinc-800 text-sm">
                  {item.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 py-2.5"
                    >
                      <dt className="text-zinc-400">{spec.label}</dt>
                      <dd className="text-right font-semibold text-zinc-100">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="rounded-2xl border border-zinc-800 bg-[#14171D] p-5 text-xs text-zinc-300">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B800]" />
                <span>
                  Respaldo técnico de Inversiones Bereshit: inspección previa,
                  gestión de flete/exportación y disponibilidad de repuestos.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
