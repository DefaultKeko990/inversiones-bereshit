import Link from "next/link";
import { createClient } from "@supabase/supabase-js";
import {
  ClipboardList,
  Wrench,
  Package,
  ArrowRight,
  ExternalLink,
  Database,
} from "lucide-react";

export const dynamic = "force-dynamic";

async function getAdminCounts() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    return { totalRequests: null, newRequests: null };
  }

  try {
    const supabase = createClient(url, serviceKey, {
      auth: { persistSession: false },
    });

    const { data, error } = await supabase
      .from("inspection_requests")
      .select("status");

    if (error || !data) {
      return { totalRequests: null, newRequests: null };
    }

    return {
      totalRequests: data.length,
      newRequests: data.filter((r) => r.status === "nuevo").length,
    };
  } catch {
    return { totalRequests: null, newRequests: null };
  }
}

export default async function AdminHomePage() {
  const { totalRequests, newRequests } = await getAdminCounts();

  return (
    <div className="min-h-screen bg-[#0F1115] text-zinc-100">
      <section className="border-b border-zinc-800 bg-[#14171D]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <span className="inline-block rounded bg-[#F5B800]/15 px-3 py-1 text-xs font-bold tracking-wider text-[#F5B800] uppercase">
            Panel Interno · Inversiones Bereshit
          </span>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            Centro de Operaciones
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-zinc-300">
            Gestiona las solicitudes de inspección técnica, el catálogo de
            maquinaria y el inventario de repuestos desde un solo lugar.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {/* Solicitudes */}
          <Link
            href="/admin/solicitudes"
            className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#181B20] p-6 transition hover:border-[#F5B800]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5B800]/15 text-[#F5B800]">
                  <ClipboardList className="h-5 w-5" />
                </span>
                {newRequests !== null ? (
                  <span className="rounded bg-[#F5B800] px-2.5 py-1 text-xs font-black text-black">
                    {newRequests} nuevos · {totalRequests} total
                  </span>
                ) : (
                  <span className="rounded bg-zinc-800 px-2.5 py-1 text-xs font-bold text-zinc-300">
                    Leads
                  </span>
                )}
              </div>

              <h2 className="mt-5 text-xl font-black text-white group-hover:text-[#F5B800]">
                Solicitudes y Cotizaciones
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Revisa los requerimientos enviados desde /contacto, filtra por
                estado, actualiza el seguimiento y abre WhatsApp directo.
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-black text-[#F5B800]">
              <span>Abrir bandeja</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </div>
          </Link>

          {/* Maquinaria */}
          <Link
            href="/admin/maquinaria"
            className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#181B20] p-6 transition hover:border-[#F5B800]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5B800]/15 text-[#F5B800]">
                  <Wrench className="h-5 w-5" />
                </span>
                <span className="rounded bg-zinc-800 px-2.5 py-1 text-xs font-bold text-zinc-300">
                  Catálogo
                </span>
              </div>

              <h2 className="mt-5 text-xl font-black text-white group-hover:text-[#F5B800]">
                Inventario de Maquinaria
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Carga, edita y publica generadores, grúas y montacargas que se
                muestran en el catálogo público de /maquinaria.
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-black text-[#F5B800]">
              <span>Gestionar equipos</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </div>
          </Link>

          {/* Repuestos */}
          <Link
            href="/admin/repuestos"
            className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#181B20] p-6 transition hover:border-[#F5B800]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5B800]/15 text-[#F5B800]">
                  <Package className="h-5 w-5" />
                </span>
                <span className="rounded bg-zinc-800 px-2.5 py-1 text-xs font-bold text-zinc-300">
                  Stock
                </span>
              </div>

              <h2 className="mt-5 text-xl font-black text-white group-hover:text-[#F5B800]">
                Repuestos y Suministros
              </h2>
              <p className="mt-2 text-sm text-zinc-400">
                Administra piezas, filtros, sellos hidráulicos y repuestos
                disponibles para publicación y cotización rápida.
              </p>
            </div>

            <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-black text-[#F5B800]">
              <span>Gestionar repuestos</span>
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </div>
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-800 bg-[#14171D] p-5 text-xs">
          <div className="flex items-center gap-2.5 text-zinc-300">
            <Database className="h-4 w-4 text-[#F5B800]" />
            <span>
              Respaldo en Supabase (`inspection_requests`) y alertas por Resend.
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/maquinaria"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-[#181B20] px-3.5 py-2 font-bold text-zinc-200 transition hover:border-[#F5B800] hover:text-[#F5B800]"
            >
              <span>Ver /maquinaria</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/repuestos"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-[#181B20] px-3.5 py-2 font-bold text-zinc-200 transition hover:border-[#F5B800] hover:text-[#F5B800]"
            >
              <span>Ver /repuestos</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-[#181B20] px-3.5 py-2 font-bold text-zinc-200 transition hover:border-[#F5B800] hover:text-[#F5B800]"
            >
              <span>Ver /contacto</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
