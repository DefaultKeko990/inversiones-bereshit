import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin, Gauge, Calendar, Shield } from "lucide-react";
import {
  fetchLiveMachinery,
  formatMachineryPrice,
  type MachineryItem,
} from "@/lib/machinery";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Maquinaria en Venta | Inversiones Bereshit",
  description:
    "Generadores eléctricos industriales, grúas, montacargas y equipos pesados disponibles para venta y exportación/importación en 2027.",
};

function StatusBadge({ status }: { status: MachineryItem["status"] }) {
  const styles =
    status === "Disponible"
      ? "bg-emerald-500 text-black"
      : status === "Reservado"
        ? "bg-[#F5B800] text-black"
        : "bg-zinc-700 text-zinc-200";

  return (
    <span className={`rounded px-2.5 py-1 text-xs font-black ${styles}`}>
      {status}
    </span>
  );
}

export default async function MaquinariaPage() {
  const items = await fetchLiveMachinery();

  return (
    <div className="min-h-screen bg-[#0F1115] text-zinc-100">
      <section className="border-b border-zinc-800 bg-[#14171D]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block rounded bg-[#F5B800]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#F5B800] uppercase">
              Venta de Equipos · Línea 2027
            </span>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              Maquinaria Pesada y Generadores
            </h1>
            <p className="text-base leading-relaxed text-zinc-300">
              Plantas eléctricas de alta capacidad, grúas, montacargas y equipos
              industriales con inspección técnica, respaldo de repuestos y
              cotización directa.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-zinc-800 bg-[#181B20] p-10 text-center">
            <h2 className="text-lg font-bold text-white">
              Estamos actualizando nuestro catálogo de maquinaria
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-zinc-400">
              En este momento estamos cargando nuevos generadores eléctricos,
              grúas y montacargas disponibles. Si necesitas un equipo o
              capacidad específica, contáctanos y te enviamos disponibilidad y
              cotización directa.
            </p>
            <div className="mt-6">
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 rounded-lg bg-[#F5B800] px-5 py-2.5 text-sm font-black text-black transition hover:bg-[#ffca28]"
              >
                <span>Solicitar cotización</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => {
              const cover = item.images[0] || "/images/placeholder-part.jpg";
              return (
                <article
                  key={item.slug}
                  className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#181B20] transition hover:border-[#F5B800]/60"
                >
                  <div className="relative h-56 w-full overflow-hidden bg-[#0F1115]">
                    <img
                      src={cover}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <StatusBadge status={item.status} />
                      <span className="rounded bg-black/75 px-2.5 py-1 text-xs font-bold text-zinc-200">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between text-xs font-bold text-zinc-400">
                      <span className="font-mono text-[#F5B800]">
                        {item.code}
                      </span>
                      <span>
                        {item.brand} {item.model ? `· ${item.model}` : ""}
                      </span>
                    </div>

                    <h2 className="mt-2 text-xl font-black text-white">
                      {item.title}
                    </h2>

                    <p className="mt-2 line-clamp-2 text-sm text-zinc-300">
                      {item.shortDescription || item.description}
                    </p>

                    <div className="mt-4 grid grid-cols-2 gap-2 border-y border-zinc-800 py-3 text-xs text-zinc-400">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#F5B800]" />
                        Año: {item.year ?? "N/D"}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Gauge className="h-3.5 w-3.5 text-[#F5B800]" />
                        Horas: {item.hours ? `${item.hours} h` : "N/D"}
                      </span>
                      <span className="col-span-2 inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#F5B800]" />
                        {item.location}
                      </span>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-4">
                      <div>
                        <span className="block text-[10px] font-bold tracking-wider text-zinc-400 uppercase">
                          Referencia
                        </span>
                        <span className="text-xl font-black text-[#F5B800]">
                          {formatMachineryPrice(item.priceUsd)}
                        </span>
                      </div>

                      <Link
                        href={`/maquinaria/${item.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5B800] px-4 py-2.5 text-xs font-black text-black transition hover:bg-[#ffca28]"
                      >
                        <span>Ver ficha</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#14171D] p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B800]" />
            <div>
              <h3 className="text-sm font-extrabold text-white">
                ¿Buscas una capacidad o modelo específico?
              </h3>
              <p className="text-xs text-zinc-400">
                Gestionamos búsqueda, inspección y cotización de generadores,
                grúas y montacargas bajo pedido.
              </p>
            </div>
          </div>
          <Link
            href="/contacto"
            className="rounded-lg border border-[#F5B800]/60 bg-[#F5B800]/10 px-4 py-2.5 text-xs font-black text-[#F5B800] transition hover:bg-[#F5B800]/20"
          >
            Solicitar equipo
          </Link>
        </div>
      </section>
    </div>
  );
}
