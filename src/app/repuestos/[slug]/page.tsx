import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Package,
  ShieldCheck,
  Building2,
  Tag,
} from "lucide-react";
import {
  INITIAL_PARTS_CATALOG,
  formatPriceUsd,
  getPartBySlug,
} from "@/lib/parts";

interface PartDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return INITIAL_PARTS_CATALOG.map((part) => ({
    slug: part.slug,
  }));
}

export async function generateMetadata({
  params,
}: PartDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const part = getPartBySlug(slug);

  if (!part) {
    return {
      title: "Repuesto no encontrado | Inversiones Bereshit",
    };
  }

  return {
    title: `${part.name} | Inversiones Bereshit`,
    description: part.shortDescription,
  };
}

export default async function PartDetailPage({ params }: PartDetailPageProps) {
  const { slug } = await params;
  const part = getPartBySlug(slug);

  if (!part) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#0F1115] text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Ruta de navegación */}
        <div className="mb-8">
          <Link
            href="/repuestos"
            className="inline-flex items-center gap-2 text-xs font-bold text-zinc-400 transition hover:text-[#F5B800]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Volver al catálogo de repuestos</span>
          </Link>
        </div>

        {/* Bloque principal: Galería + Compra/Ficha */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Fotos */}
          <div className="space-y-4 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#181B20]">
              <img
                src={part.images[0]}
                alt={part.name}
                className="h-80 w-full object-cover sm:h-[420px]"
              />
            </div>

            {part.images.length > 1 && (
              <div className="grid grid-cols-3 gap-3">
                {part.images.map((imgUrl, idx) => (
                  <div
                    key={imgUrl + idx}
                    className="overflow-hidden rounded-lg border border-zinc-800 bg-[#181B20]"
                  >
                    <img
                      src={imgUrl}
                      alt={`${part.name} - vista ${idx + 1}`}
                      className="h-24 w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Información comercial y técnica */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-zinc-800 bg-[#181B20] p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="inline-flex items-center gap-1 rounded bg-[#F5B800]/15 px-2.5 py-1 text-[#F5B800]">
                  <Tag className="h-3.5 w-3.5" />
                  {part.brand}
                </span>
                <span className="rounded border border-zinc-700 bg-[#0F1115] px-2.5 py-1 font-mono text-zinc-300">
                  SKU: {part.sku}
                </span>
                <span
                  className={`rounded px-2.5 py-1 ${
                    part.availability === "Disponible"
                      ? "bg-emerald-500/90 text-black"
                      : part.availability === "Bajo Pedido"
                        ? "bg-[#F5B800] text-black"
                        : "bg-zinc-700 text-zinc-200"
                  }`}
                >
                  {part.availability}
                </span>
              </div>

              <h1 className="mt-4 text-2xl font-black text-white sm:text-3xl">
                {part.name}
              </h1>

              <div className="mt-5 flex flex-wrap items-baseline gap-4 border-y border-zinc-800 py-4">
                <div>
                  <span className="block text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                    Precio unitario
                  </span>
                  <span className="text-3xl font-black text-[#F5B800] sm:text-4xl">
                    {formatPriceUsd(part.priceUsd)}
                  </span>
                </div>
                <div className="border-l border-zinc-800 pl-4 text-xs text-zinc-300">
                  <span className="flex items-center gap-1.5 font-semibold text-zinc-100">
                    <Package className="h-4 w-4 text-[#F5B800]" />
                    Stock actual: {part.stock} unidad(es)
                  </span>
                  <span className="mt-1 block text-zinc-400">
                    Condición: {part.condition}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-zinc-300">
                {part.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 text-xs sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-[#0F1115] p-3">
                  <Building2 className="h-4 w-4 shrink-0 text-[#F5B800]" />
                  <div>
                    <span className="block text-zinc-400">Proveedor</span>
                    <span className="font-bold text-zinc-100">
                      {part.supplier}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-lg border border-zinc-800 bg-[#0F1115] p-3">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#F5B800]" />
                  <div>
                    <span className="block text-zinc-400">Categoría</span>
                    <span className="font-bold text-zinc-100">
                      {part.category}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Dimensiones y especificaciones */}
            <div className="rounded-2xl border border-zinc-800 bg-[#181B20] p-6">
              <h2 className="text-base font-extrabold text-white">
                Dimensiones y Especificaciones
              </h2>
              <dl className="mt-4 divide-y divide-zinc-800 text-sm">
                {part.dimensions.map((dim) => (
                  <div
                    key={dim.label}
                    className="flex items-center justify-between gap-4 py-2.5"
                  >
                    <dt className="text-zinc-400">{dim.label}</dt>
                    <dd className="text-right font-semibold text-zinc-100">
                      {dim.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Compatibilidad */}
            <div className="rounded-2xl border border-zinc-800 bg-[#181B20] p-6">
              <h2 className="text-base font-extrabold text-white">
                Compatibilidad y Aplicaciones
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-zinc-300">
                {part.compatibility.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B800]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
