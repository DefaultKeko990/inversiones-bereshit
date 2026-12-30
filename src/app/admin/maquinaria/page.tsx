"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  Save,
  Trash2,
  RefreshCw,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  LogOut,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import {
  machineryItemToRow,
  rowToMachineryItem,
  formatMachineryPrice,
  type MachineryCategory,
  type MachineryItem,
  type MachineryRow,
  type MachineryStatus,
} from "@/lib/machinery";

const CATEGORIES: MachineryCategory[] = [
  "Generadores Eléctricos",
  "Grúas y Elevación",
  "Montacargas",
  "Construcción",
];

const STATUSES: MachineryStatus[] = ["Disponible", "Reservado", "Vendido"];

export default function AdminMaquinariaPage() {
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);

  const [items, setItems] = useState<MachineryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [busySlug, setBusySlug] = useState<string | null>(null);
  const [message, setMessage] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const [showNewForm, setShowNewForm] = useState(false);
  const [code, setCode] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<MachineryCategory>(
    "Generadores Eléctricos",
  );
  const [brand, setBrand] = useState("Caterpillar");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [hours, setHours] = useState("");
  const [condition, setCondition] = useState("Usado en buen estado");
  const [location, setLocation] = useState("Venezuela / Bajo Importación");
  const [status, setStatus] = useState<MachineryStatus>("Disponible");
  const [priceUsd, setPriceUsd] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");

  async function fetchItems() {
    setLoading(true);
    setMessage(null);
    const { data, error } = await supabase
      .from("machinery")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage({
        type: "err",
        text: `Error cargando maquinaria: ${error.message}`,
      });
      setLoading(false);
      return;
    }

    setItems((data as MachineryRow[]).map(rowToMachineryItem));
    setLoading(false);
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace("/admin/login");
        return;
      }
      setAuthChecked(true);
      fetchItems();
    });
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  function slugify(text: string): string {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !code.trim()) {
      setMessage({
        type: "err",
        text: "Debes ingresar Código y Título del equipo.",
      });
      return;
    }

    const parsedPrice =
      priceUsd.trim() === "" || Number(priceUsd) <= 0 ? null : Number(priceUsd);

    const newItem: MachineryItem = {
      slug: slugify(`${title}-${code}`),
      code: code.trim().toUpperCase(),
      title: title.trim(),
      category,
      brand: brand.trim() || "Multimarca",
      model: model.trim(),
      year: year.trim() ? Number(year) : null,
      hours: hours.trim() ? Number(hours) : null,
      condition: condition.trim() || "Usado en buen estado",
      location: location.trim() || "Venezuela",
      status,
      priceUsd: parsedPrice,
      shortDescription:
        description.trim().slice(0, 160) ||
        "Equipo industrial disponible para cotización.",
      description:
        description.trim() ||
        "Equipo industrial gestionado por Inversiones Bereshit.",
      specs: [],
      images: imageUrl.trim() ? [imageUrl.trim()] : [],
    };

    setBusySlug("new");
    setMessage(null);

    const { error } = await supabase
      .from("machinery")
      .insert(machineryItemToRow(newItem));

    if (error) {
      setMessage({
        type: "err",
        text: `Error al guardar equipo: ${error.message}`,
      });
    } else {
      setMessage({
        type: "ok",
        text: `Equipo ${newItem.code} publicado en Supabase.`,
      });
      setCode("");
      setTitle("");
      setModel("");
      setYear("");
      setHours("");
      setPriceUsd("");
      setImageUrl("");
      setDescription("");
      setShowNewForm(false);
      await fetchItems();
    }
    setBusySlug(null);
  }

  function updateLocal<K extends keyof MachineryItem>(
    slug: string,
    field: K,
    value: MachineryItem[K],
  ) {
    setItems((prev) =>
      prev.map((row) => (row.slug === slug ? { ...row, [field]: value } : row)),
    );
  }

  async function handleSaveRow(item: MachineryItem) {
    setBusySlug(item.slug);
    setMessage(null);

    const { error } = await supabase
      .from("machinery")
      .update({
        price_usd: item.priceUsd,
        status: item.status,
      })
      .eq("slug", item.slug);

    if (error) {
      setMessage({
        type: "err",
        text: `Error guardando ${item.code}: ${error.message}`,
      });
    } else {
      setMessage({
        type: "ok",
        text: `Actualizado ${item.code} (${formatMachineryPrice(item.priceUsd)} · ${item.status})`,
      });
    }
    setBusySlug(null);
  }

  async function handleDeleteRow(item: MachineryItem) {
    if (!confirm(`¿Eliminar "${item.title}" (${item.code})?`)) return;
    setBusySlug(item.slug);
    setMessage(null);

    const { error } = await supabase
      .from("machinery")
      .delete()
      .eq("slug", item.slug);

    if (error) {
      setMessage({
        type: "err",
        text: `Error eliminando ${item.code}: ${error.message}`,
      });
    } else {
      setItems((prev) => prev.filter((row) => row.slug !== item.slug));
      setMessage({ type: "ok", text: `Eliminado ${item.code}` });
    }
    setBusySlug(null);
  }

  return (
    <div className="min-h-screen bg-[#0F1115] text-zinc-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {!authChecked ? (
          <div className="flex min-h-[60vh] items-center justify-center text-sm text-zinc-400">
            Verificando sesión de administrador...
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4 border-b border-zinc-800 pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-zinc-400">
                  <Link
                    href="/maquinaria"
                    className="inline-flex items-center gap-1.5 hover:text-[#F5B800]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Ver /maquinaria</span>
                  </Link>
                  <Link
                    href="/admin/repuestos"
                    className="hover:text-[#F5B800]"
                  >
                    Ir a /admin/repuestos
                  </Link>
                </div>
                <h1 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  Panel de Administración · Maquinaria
                </h1>
                <p className="mt-1 text-sm text-zinc-400">
                  Publica generadores, grúas y montacargas y controla su
                  disponibilidad.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={fetchItems}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-[#181B20] px-3.5 py-2 text-xs font-bold text-zinc-200 hover:border-[#F5B800]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  <span>Recargar</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewForm((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#F5B800] px-4 py-2 text-xs font-black text-black hover:bg-[#ffca28]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Nuevo equipo</span>
                </button>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-[#181B20] px-3.5 py-2 text-xs font-bold text-zinc-300 hover:border-red-500/60 hover:text-red-400"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Cerrar sesión</span>
                </button>
              </div>
            </div>

            {message && (
              <div
                className={`mt-6 flex items-center gap-2.5 rounded-lg border px-4 py-3 text-sm font-medium ${
                  message.type === "ok"
                    ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                    : "border-red-500/40 bg-red-500/10 text-red-300"
                }`}
              >
                {message.type === "ok" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                <span>{message.text}</span>
              </div>
            )}

            {showNewForm && (
              <form
                onSubmit={handleCreate}
                className="mt-6 rounded-2xl border border-[#F5B800]/40 bg-[#181B20] p-6"
              >
                <h2 className="text-base font-extrabold text-white">
                  Publicar nuevo equipo
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Código *
                    </label>
                    <input
                      type="text"
                      required
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder="MAQ-GEN-01"
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Título del equipo *
                    </label>
                    <input
                      type="text"
                      required
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="Generador Diésel 500 kVA Insonorizado"
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Categoría
                    </label>
                    <select
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as MachineryCategory)
                      }
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    >
                      {CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Marca
                    </label>
                    <input
                      type="text"
                      value={brand}
                      onChange={(e) => setBrand(e.target.value)}
                      placeholder="Caterpillar / Cummins / Grove"
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Modelo
                    </label>
                    <input
                      type="text"
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                      placeholder="C15 / RT740"
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Año
                    </label>
                    <input
                      type="number"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      placeholder="2021"
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Horas de uso
                    </label>
                    <input
                      type="number"
                      value={hours}
                      onChange={(e) => setHours(e.target.value)}
                      placeholder="2400"
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Precio USD (vacío = Consultar)
                    </label>
                    <input
                      type="number"
                      value={priceUsd}
                      onChange={(e) => setPriceUsd(e.target.value)}
                      placeholder="85000"
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Estado
                    </label>
                    <select
                      value={status}
                      onChange={(e) =>
                        setStatus(e.target.value as MachineryStatus)
                      }
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Ubicación
                    </label>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Condición
                    </label>
                    <input
                      type="text"
                      value={condition}
                      onChange={(e) => setCondition(e.target.value)}
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      URL de imagen principal
                    </label>
                    <input
                      type="url"
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Descripción técnica
                    </label>
                    <textarea
                      rows={3}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Detalles de potencia, voltaje, pluma, capacidad o estado operativo..."
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowNewForm(false)}
                    className="rounded-md border border-zinc-700 px-4 py-2 text-xs font-bold text-zinc-300 hover:bg-zinc-800"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    disabled={busySlug === "new"}
                    className="rounded-md bg-[#F5B800] px-5 py-2 text-xs font-black text-black hover:bg-[#ffca28]"
                  >
                    {busySlug === "new" ? "Guardando..." : "Publicar equipo"}
                  </button>
                </div>
              </form>
            )}

            <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-800 bg-[#181B20]">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-zinc-800 bg-[#14171D] text-xs font-bold tracking-wider text-zinc-400 uppercase">
                    <tr>
                      <th className="px-4 py-3.5">Código / Equipo</th>
                      <th className="px-4 py-3.5">Categoría</th>
                      <th className="px-4 py-3.5">Precio USD</th>
                      <th className="px-4 py-3.5">Estado</th>
                      <th className="px-4 py-3.5 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800">
                    {loading ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-4 py-10 text-center text-zinc-400"
                        >
                          Cargando maquinaria desde Supabase...
                        </td>
                      </tr>
                    ) : items.length === 0 ? (
                      <tr>
                        <td
                          colSpan={5}
                          className="px-4 py-10 text-center text-zinc-400"
                        >
                          No hay equipos aún. Haz clic en{" "}
                          <strong className="text-[#F5B800]">
                            “Nuevo equipo”
                          </strong>{" "}
                          para publicar tu primer generador, grúa o montacargas.
                        </td>
                      </tr>
                    ) : (
                      items.map((item) => (
                        <tr key={item.slug} className="hover:bg-[#1E222A]/60">
                          <td className="px-4 py-3.5">
                            <span className="block font-mono text-xs text-[#F5B800]">
                              {item.code}
                            </span>
                            <Link
                              href={`/maquinaria/${item.slug}`}
                              className="font-bold text-white hover:underline"
                            >
                              {item.title}
                            </Link>
                          </td>
                          <td className="px-4 py-3.5 text-zinc-300">
                            {item.category}
                          </td>
                          <td className="px-4 py-3.5">
                            <input
                              type="number"
                              min="0"
                              value={item.priceUsd ?? ""}
                              placeholder="Consultar"
                              onChange={(e) =>
                                updateLocal(
                                  item.slug,
                                  "priceUsd",
                                  e.target.value === ""
                                    ? null
                                    : Number(e.target.value),
                                )
                              }
                              className="w-32 rounded border border-zinc-700 bg-[#0F1115] px-2.5 py-1.5 text-sm font-bold text-[#F5B800] focus:border-[#F5B800] focus:outline-none"
                            />
                          </td>
                          <td className="px-4 py-3.5">
                            <select
                              value={item.status}
                              onChange={(e) =>
                                updateLocal(
                                  item.slug,
                                  "status",
                                  e.target.value as MachineryStatus,
                                )
                              }
                              className="rounded border border-zinc-700 bg-[#0F1115] px-2.5 py-1.5 text-xs font-semibold text-white focus:border-[#F5B800] focus:outline-none"
                            >
                              {STATUSES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-3.5 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleSaveRow(item)}
                                disabled={busySlug === item.slug}
                                className="inline-flex items-center gap-1 rounded bg-[#F5B800] px-3 py-1.5 text-xs font-black text-black hover:bg-[#ffca28] disabled:opacity-50"
                              >
                                <Save className="h-3.5 w-3.5" />
                                <span>Guardar</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteRow(item)}
                                disabled={busySlug === item.slug}
                                className="rounded border border-zinc-700 p-1.5 text-zinc-400 hover:border-red-500/60 hover:text-red-400"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
