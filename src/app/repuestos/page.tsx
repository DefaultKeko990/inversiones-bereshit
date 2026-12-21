import type { Metadata } from "next";
import { PartsCatalog } from "@/components/PartsCatalog";

export const metadata: Metadata = {
  title: "Catálogo de Repuestos | Inversiones Bereshit",
  description:
    "Explora repuestos industriales con precios actualizados para generadores eléctricos, motores Cummins, Caterpillar, Perkins, Volvo Penta, sistemas hidráulicos y montacargas.",
};

export default function RepuestosPage() {
  return (
    <div className="min-h-screen bg-[#0F1115] text-zinc-100">
      {/* Encabezado */}
      <section className="border-b border-zinc-800 bg-[#14171D]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block rounded bg-[#F5B800]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#F5B800] uppercase">
              Catálogo B2B · Precios en USD
            </span>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              Repuestos y Componentes Industriales
            </h1>
            <p className="text-base leading-relaxed text-zinc-300">
              Encuentra partes para generadores eléctricos, sistemas
              hidráulicos, montacargas y electrónica de motor. Haz clic en
              cualquier producto para ver su ficha técnica, dimensiones y
              disponibilidad.
            </p>
          </div>
        </div>
      </section>

      {/* Catálogo interactivo */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <PartsCatalog />
      </section>
    </div>
  );
}
