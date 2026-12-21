"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, Package, ArrowUpRight, Tag } from "lucide-react";
import {
  INITIAL_PARTS_CATALOG,
  formatPriceUsd,
  type PartItem,
} from "@/lib/parts";

const CATEGORIES = [
  "Todas",
  "Generadores y Motores",
  "Sistemas Hidráulicos",
  "Montacargas",
  "Eléctrica y ECU",
  "Cromo Duro y Transmisión",
] as const;

const BRANDS = [
  "Todas",
  "Cummins",
  "Caterpillar",
  "Perkins",
  "Volvo Penta",
  "Isuzu",
  "Multimarca",
] as const;

interface PartsCatalogProps {
  items?: PartItem[];
}

export function PartsCatalog({
  items = INITIAL_PARTS_CATALOG,
}: PartsCatalogProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Todas");
  const [selectedBrand, setSelectedBrand] = useState<string>("Todas");

  const filteredParts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((part) => {
      const matchesCategory =
        selectedCategory === "Todas" || part.category === selectedCategory;
      const matchesBrand =
        selectedBrand === "Todas" || part.brand === selectedBrand;
      const matchesQuery =
        !q ||
        part.name.toLowerCase().includes(q) ||
        part.sku.toLowerCase().includes(q) ||
        part.brand.toLowerCase().includes(q) ||
        part.shortDescription.toLowerCase().includes(q);
      return matchesCategory && matchesBrand && matchesQuery;
    });
  }, [items, query, selectedCategory, selectedBrand]);

  return (
    <div className="space-y-8">
      {/* Barra de búsqueda y filtros */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-zinc-800 bg-[#181B20] p-4 sm:p-5 md:grid-cols-12">
        <div className="relative md:col-span-6">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre, SKU o marca (ej. AVR, sellos, Cummins)..."
            className="w-full rounded-md border border-zinc-700 bg-[#0F1115] py-2.5 pr-4 pl-10 text-sm text-white placeholder-zinc-500 focus:border-[#F5B800] focus:outline-none"
          />
        </div>

        <div className="md:col-span-3">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            aria-label="Filtrar por categoría"
            className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2.5 text-sm text-white focus:border-[#F5B800] focus:outline-none"
          >
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "Todas" ? "Todas las categorías" : cat}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-3">
          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
            aria-label="Filtrar por marca"
            className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2.5 text-sm text-white focus:border-[#F5B800] focus:outline-none"
          >
            {BRANDS.map((brand) => (
              <option key={brand} value={brand}>
                {brand === "Todas" ? "Todas las marcas" : brand}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Contador de resultados */}
      <div className="flex items-center justify-between text-xs text-zinc-400">
        <span>
          Mostrando{" "}
          <strong className="text-zinc-100">{filteredParts.length}</strong>{" "}
          repuesto(s)
        </span>
        {(query ||
          selectedCategory !== "Todas" ||
          selectedBrand !== "Todas") && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("Todas");
              setSelectedBrand("Todas");
            }}
            className="font-semibold text-[#F5B800] hover:underline"
          >
            Limpiar filtros
          </button>
        )}
      </div>

      {/* Grid de productos */}
      {filteredParts.length === 0 ? (
        <div className="rounded-2xl border border-zinc-800 bg-[#181B20] p-12 text-center">
          <Package className="mx-auto h-10 w-10 text-zinc-600" />
          <p className="mt-3 text-base font-bold text-zinc-200">
            No encontramos repuestos con esos filtros
          </p>
          <p className="mt-1 text-sm text-zinc-400">
            Prueba otra palabra clave, SKU o cambia la categoría seleccionada.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredParts.map((part) => (
            <Link
              key={part.slug}
              href={`/repuestos/${part.slug}`}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-zinc-800 bg-[#181B20] transition hover:border-[#F5B800]/70"
            >
              <div>
                <div className="relative overflow-hidden border-b border-zinc-800 bg-[#0F1115]">
                  <img
                    src={part.images[0]}
                    alt={part.name}
                    className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-3 left-3 rounded px-2 py-0.5 text-[11px] font-bold ${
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

                <div className="p-5">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-zinc-400">
                    <span className="inline-flex items-center gap-1 text-[#F5B800]">
                      <Tag className="h-3 w-3" />
                      {part.brand}
                    </span>
                    <span className="font-mono">{part.sku}</span>
                  </div>

                  <h3 className="mt-2 line-clamp-2 text-base font-bold text-white transition group-hover:text-[#F5B800]">
                    {part.name}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-zinc-300">
                    {part.shortDescription}
                  </p>
                </div>
              </div>

              <div className="flex items-end justify-between border-t border-zinc-800/90 px-5 py-4">
                <div>
                  <span className="block text-[10px] font-bold tracking-wider text-zinc-400 uppercase">
                    Precio unitario
                  </span>
                  <span className="text-xl font-black text-[#F5B800]">
                    {formatPriceUsd(part.priceUsd)}
                  </span>
                </div>

                <span className="inline-flex items-center gap-1 rounded-md bg-zinc-900 px-3 py-2 text-xs font-bold text-zinc-100 transition group-hover:bg-[#F5B800] group-hover:text-black">
                  <span>Ver ficha</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
