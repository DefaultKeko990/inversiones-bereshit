"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  RefreshCw,
  PhoneCall,
  Building2,
  MapPin,
  Calendar,
  Wrench,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";

type InspectionRequest = {
  id: string;
  created_at: string;
  full_name: string;
  company: string | null;
  phone: string;
  email: string | null;
  location: string;
  equipment_type: string;
  preferred_date: string | null;
  details: string;
  status: string;
};

const STATUS_OPTIONS = [
  { value: "nuevo", label: "Nuevo", badge: "bg-[#F5B800] text-black" },
  { value: "en_proceso", label: "En proceso", badge: "bg-sky-500 text-black" },
  { value: "cotizado", label: "Cotizado", badge: "bg-purple-500 text-white" },
  { value: "cerrado", label: "Cerrado", badge: "bg-emerald-500 text-black" },
];

function getStatusBadge(status: string) {
  return (
    STATUS_OPTIONS.find((s) => s.value === status)?.badge ??
    "bg-zinc-700 text-zinc-200"
  );
}

function getStatusLabel(status: string) {
  return STATUS_OPTIONS.find((s) => s.value === status)?.label ?? status;
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleString("es-VE", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function buildDirectWhatsApp(phone: string, name: string, equipment: string) {
  const digits = phone.replace(/\D/g, "");
  const message = encodeURIComponent(
    `Hola ${name}, te escribimos de Inversiones Bereshit respecto a tu solicitud de inspección/cotización para: ${equipment}.`,
  );
  return `https://wa.me/${digits}?text=${message}`;
}

export default function AdminSolicitudesPage() {
  const [items, setItems] = useState<InspectionRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState("todos");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const loadItems = async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/admin/solicitudes", { cache: "no-store" });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data?.error || "No se pudieron cargar las solicitudes.");
        return;
      }
      setItems(data.items ?? []);
    } catch {
      setErrorMsg("Error de conexión al cargar las solicitudes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadItems();
  }, []);

  const handleStatusChange = async (id: string, newStatus: string) => {
    setUpdatingId(id);
    try {
      const res = await fetch("/api/admin/solicitudes", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      if (!res.ok) {
        return;
      }
      setItems((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status: newStatus } : item,
        ),
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredItems =
    filterStatus === "todos"
      ? items
      : items.filter((item) => item.status === filterStatus);

  return (
    <div className="min-h-screen bg-[#0F1115] text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 transition hover:text-[#F5B800]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Volver a /admin
            </Link>
            <h1 className="mt-2 text-2xl font-black text-white sm:text-3xl">
              Solicitudes de Inspección y Cotización
            </h1>
            <p className="mt-1 text-sm text-zinc-400">
              {items.length} solicitud{items.length === 1 ? "" : "es"}{" "}
              registrada
              {items.length === 1 ? "" : "s"} en Supabase.
            </p>
          </div>

          <button
            type="button"
            onClick={loadItems}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-zinc-700 bg-[#181B20] px-4 py-2.5 text-xs font-bold text-zinc-200 transition hover:border-[#F5B800] hover:text-[#F5B800] disabled:opacity-60"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            Actualizar
          </button>
        </div>

        {/* Filtros por estado */}
        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilterStatus("todos")}
            className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
              filterStatus === "todos"
                ? "bg-[#F5B800] text-black"
                : "border border-zinc-800 bg-[#181B20] text-zinc-300 hover:border-zinc-600"
            }`}
          >
            Todos ({items.length})
          </button>
          {STATUS_OPTIONS.map((opt) => {
            const count = items.filter((i) => i.status === opt.value).length;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFilterStatus(opt.value)}
                className={`rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                  filterStatus === opt.value
                    ? "bg-[#F5B800] text-black"
                    : "border border-zinc-800 bg-[#181B20] text-zinc-300 hover:border-zinc-600"
                }`}
              >
                {opt.label} ({count})
              </button>
            );
          })}
        </div>

        {errorMsg && (
          <div className="mt-6 flex items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-200">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {loading ? (
          <div className="mt-8 rounded-2xl border border-zinc-800 bg-[#181B20] p-10 text-center text-sm text-zinc-400">
            Cargando solicitudes...
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-zinc-800 bg-[#181B20] p-10 text-center text-sm text-zinc-400">
            No hay solicitudes en esta categoría todavía.
          </div>
        ) : (
          <div className="mt-6 space-y-4">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-zinc-800 bg-[#181B20] p-5 sm:p-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded px-2.5 py-0.5 text-[11px] font-black uppercase ${getStatusBadge(item.status)}`}
                      >
                        {getStatusLabel(item.status)}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {formatDate(item.created_at)}
                      </span>
                    </div>

                    <h2 className="text-lg font-black text-white">
                      {item.full_name}
                    </h2>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-300">
                      {item.company && (
                        <span className="inline-flex items-center gap-1">
                          <Building2 className="h-3.5 w-3.5 text-[#F5B800]" />
                          {item.company}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3.5 w-3.5 text-[#F5B800]" />
                        {item.location}
                      </span>
                      {item.preferred_date && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-[#F5B800]" />
                          {item.preferred_date}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      value={item.status}
                      disabled={updatingId === item.id}
                      onChange={(e) =>
                        handleStatusChange(item.id, e.target.value)
                      }
                      className="rounded-lg border border-zinc-700 bg-[#0F1115] px-3 py-2 text-xs font-bold text-white focus:border-[#F5B800] focus:outline-none disabled:opacity-60"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>

                    <a
                      href={buildDirectWhatsApp(
                        item.phone,
                        item.full_name,
                        item.equipment_type,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5B800] px-3.5 py-2 text-xs font-black text-black transition hover:bg-[#ffca28]"
                    >
                      <PhoneCall className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </div>

                <div className="mt-4 rounded-xl border border-zinc-800 bg-[#0F1115] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#F5B800]">
                    <Wrench className="h-3.5 w-3.5" />
                    <span>{item.equipment_type}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-200">
                    {item.details}
                  </p>
                  <p className="mt-3 text-xs text-zinc-400">
                    Teléfono:{" "}
                    <span className="font-semibold text-zinc-200">
                      {item.phone}
                    </span>
                    {item.email && (
                      <>
                        {" · "}Correo:{" "}
                        <span className="font-semibold text-zinc-200">
                          {item.email}
                        </span>
                      </>
                    )}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
