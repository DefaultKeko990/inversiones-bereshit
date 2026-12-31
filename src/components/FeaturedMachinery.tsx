import Link from "next/link";
import { ArrowRight, Calendar, Gauge, MapPin } from "lucide-react";
import { fetchLiveMachinery, formatMachineryPrice } from "@/lib/machinery";

export async function FeaturedMachinery() {
  const allItems = await fetchLiveMachinery();
  // Mostramos primero los que están "Disponible" (hasta 3 equipos)
  const featured = allItems
    .filter((item) => item.status !== "Vendido")
    .slice(0, 3);

  if (featured.length === 0) {
    return null;
  }

  return (
    <section className="border-t border-zinc-800 bg-[#14171D] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded bg-[#F5B800]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#F5B800] uppercase">
              Venta de Equipos
            </span>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-white sm:text-3xl">
              Maquinaria Destacada
            </h2>
            <p className="mt-1 text-sm text-zinc-400">
              Generadores eléctricos, grúas y montacargas listos para cotizar.
            </p>
          </div>

          <Link
            href="/maquinaria"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#F5B800] transition hover:text-[#ffca28]"
          >
            <span>Ver todo el catálogo</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => {
            const cover = item.images[0] || "/images/placeholder-part.jpg";
            return (
              <article
                key={item.slug}
                className="flex flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-[#181B20] transition hover:border-[#F5B800]/60"
              >
                <div className="relative h-52 w-full overflow-hidden bg-[#0F1115]">
                  <img
                    src={cover}
                    alt={item.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span
                      className={`rounded px-2.5 py-1 text-xs font-black ${
                        item.status === "Disponible"
                          ? "bg-emerald-500 text-black"
                          : "bg-[#F5B800] text-black"
                      }`}
                    >
                      {item.status}
                    </span>
                    <span className="rounded bg-black/75 px-2.5 py-1 text-xs font-bold text-zinc-200">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between text-xs font-bold text-zinc-400">
                    <span className="font-mono text-[#F5B800]">
                      {item.code}
                    </span>
                    <span>
                      {item.brand} {item.model ? `· ${item.model}` : ""}
                    </span>
                  </div>

                  <h3 className="mt-2 text-lg font-black text-white">
                    {item.title}
                  </h3>

                  <div className="mt-3 grid grid-cols-2 gap-2 border-y border-zinc-800 py-2.5 text-xs text-zinc-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#F5B800]" />
                      {item.year ?? "N/D"}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Gauge className="h-3.5 w-3.5 text-[#F5B800]" />
                      {item.hours ? `${item.hours} h` : "N/D"}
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
                      <span className="text-lg font-black text-[#F5B800]">
                        {formatMachineryPrice(item.priceUsd)}
                      </span>
                    </div>

                    <Link
                      href={`/maquinaria/${item.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5B800] px-3.5 py-2 text-xs font-black text-black transition hover:bg-[#ffca28]"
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
      </div>
    </section>
  );
}
