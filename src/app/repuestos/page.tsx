import type { Metadata } from "next";
import { PartsCatalog } from "@/components/PartsCatalog";
import { fetchLiveParts } from "@/lib/parts";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Catálogo de Repuestos | Inversiones Bereshit",
  description:
    "Explora repuestos industriales con precios actualizados en vivo para generadores eléctricos, motores Cummins, Caterpillar, Perkins, Volvo Penta, sistemas hidráulicos y montacargas.",
};

export default async function RepuestosPage() {
  const parts = await fetchLiveParts();

  return (
    <div className="min-h-screen bg-[#0F1115] text-zinc-100">
      <section className="border-b border-zinc-800 bg-[#14171D]">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <span className="inline-block rounded bg-[#F5B800]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#F5B800] uppercase">
              Catálogo B2B · Precios en USD en Vivo
            </span>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-5xl">
              Repuestos y Componentes Industriales
            </h1>
            <p className="text-base leading-relaxed text-zinc-300">
              Precios y stock sincronizados directamente con el inventario de
              Inversiones Bereshit. Haz clic en cualquier producto para ver su
              ficha técnica, dimensiones y compatibilidad.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <PartsCatalog items={parts} />
      </section>
    </div>
  );
}
