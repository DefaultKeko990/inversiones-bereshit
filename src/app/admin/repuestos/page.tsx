"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Plus,
  Save,
  Trash2,
  Database,
  RefreshCw,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  LogOut,
} from "lucide-react";
import {
  supabase,
  rowToPartItem,
  partItemToRow,
  type PartRow,
} from "@/lib/supabase";
import {
  INITIAL_PARTS_CATALOG,
  formatPriceUsd,
  type PartItem,
} from "@/lib/parts";

const CATEGORIES: PartItem["category"][] = [
  "Generadores y Motores",
  "Sistemas Hidráulicos",
  "Montacargas",
  "Eléctrica y ECU",
  "Cromo Duro y Transmisión",
];

const BRANDS: PartItem["brand"][] = [
  "Cummins",
  "Caterpillar",
  "Perkins",
  "Volvo Penta",
  "Isuzu",
  "Multimarca",
];

const AVAILABILITY_OPTIONS: PartItem["availability"][] = [
  "Disponible",
  "Bajo Pedido",
  "Agotado",
];

export default function AdminRepuestosPage() {
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);

  const [parts, setParts] = useState<PartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [busySlug, setBusySlug] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [message, setMessage] = useState<{
    type: "ok" | "err";
    text: string;
  } | null>(null);

  const [showNewForm, setShowNewForm] = useState(false);
  const [newSku, setNewSku] = useState("");
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState<PartItem["category"]>(
    "Generadores y Motores",
  );
  const [newBrand, setNewBrand] = useState<PartItem["brand"]>("Cummins");
  const [newPrice, setNewPrice] = useState("0");
  const [newStock, setNewStock] = useState("1");
  const [newAvailability, setNewAvailability] =
    useState<PartItem["availability"]>("Disponible");
  const [newShortDesc, setNewShortDesc] = useState("");
  const [newImageUrl, setNewImageUrl] = useState("");

  async function fetchParts() {
    setLoading(true);
    setMessage(null);
    const { data, error } = await supabase
      .from("parts")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage({
        type: "err",
        text: `Error al cargar desde Supabase: ${error.message}`,
      });
      setLoading(false);
      return;
    }

    const mapped = (data as PartRow[]).map(rowToPartItem);
    setParts(mapped);
    setLoading(false);
  }

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace("/admin/login");
        return;
      }
      setAuthChecked(true);
      fetchParts();
    });
  }, [router]);

  async function handleLogout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  async function handleSeedInitialParts() {
    setSeeding(true);
    setMessage(null);
    const rows = INITIAL_PARTS_CATALOG.map(partItemToRow);

    const { error } = await supabase
      .from("parts")
      .upsert(rows, { onConflict: "slug" });

    if (error) {
      setMessage({
        type: "err",
        text: `Error al cargar iniciales: ${error.message}`,
      });
    } else {
      setMessage({
        type: "ok",
        text: "Repuestos iniciales cargados en Supabase correctamente.",
      });
      await fetchParts();
    }
    setSeeding(false);
  }

  function updateLocalField<K extends keyof PartItem>(
    slug: string,
    field: K,
    value: PartItem[K],
  ) {
    setParts((prev) =>
      prev.map((item) =>
        item.slug === slug ? { ...item, [field]: value } : item,
      ),
    );
  }

  async function handleSaveRow(part: PartItem) {
    setBusySlug(part.slug);
    setMessage(null);

    const { error } = await supabase
      .from("parts")
      .update({
        price_usd: Number(part.priceUsd),
        stock: Number(part.stock),
        availability: part.availability,
      })
      .eq("slug", part.slug);

    if (error) {
      setMessage({
        type: "err",
        text: `No se pudo guardar ${part.sku}: ${error.message}`,
      });
    } else {
      setMessage({
        type: "ok",
        text: `Guardado: ${part.sku} (${formatPriceUsd(part.priceUsd)} · Stock: ${part.stock})`,
      });
    }
    setBusySlug(null);
  }

  async function handleDeleteRow(part: PartItem) {
    if (!confirm(`¿Seguro que deseas eliminar "${part.name}" (${part.sku})?`)) {
      return;
    }
    setBusySlug(part.slug);
    setMessage(null);

    const { error } = await supabase
      .from("parts")
      .delete()
      .eq("slug", part.slug);

    if (error) {
      setMessage({
        type: "err",
        text: `Error al eliminar ${part.sku}: ${error.message}`,
      });
    } else {
      setParts((prev) => prev.filter((item) => item.slug !== part.slug));
      setMessage({
        type: "ok",
        text: `Eliminado: ${part.sku}`,
      });
    }
    setBusySlug(null);
  }

  function slugify(text: string): string {
    return text
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  async function handleCreatePart(e: React.FormEvent) {
    e.preventDefault();
    if (!newName.trim() || !newSku.trim()) {
      setMessage({
        type: "err",
        text: "Debes ingresar al menos SKU y Nombre del repuesto.",
      });
      return;
    }

    const slug = slugify(`${newName}-${newSku}`);
    const newItem: PartItem = {
      slug,
      sku: newSku.trim().toUpperCase(),
      name: newName.trim(),
      category: newCategory,
      brand: newBrand,
      supplier: "Inversiones Bereshit",
      condition: "Nuevo OEM",
      availability: newAvailability,
      priceUsd: Number(newPrice) || 0,
      stock: Number(newStock) || 0,
      shortDescription:
        newShortDesc.trim() || "Repuesto industrial disponible.",
      description:
        newShortDesc.trim() ||
        "Repuesto industrial suministrado por Inversiones Bereshit.",
      images: newImageUrl.trim() ? [newImageUrl.trim()] : [],
      dimensions: [],
      compatibility: [],
    };

    setBusySlug("new");
    setMessage(null);

    const { error } = await supabase
      .from("parts")
      .insert(partItemToRow(newItem));

    if (error) {
      setMessage({
        type: "err",
        text: `Error al crear repuesto: ${error.message}`,
      });
    } else {
      setMessage({
        type: "ok",
        text: `Repuesto ${newItem.sku} creado en Supabase.`,
      });
      setNewSku("");
      setNewName("");
      setNewPrice("0");
      setNewStock("1");
      setNewShortDesc("");
      setNewImageUrl("");
      setShowNewForm(false);
      await fetchParts();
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
                <Link
                  href="/repuestos"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 transition hover:text-[#F5B800]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Ver catálogo público</span>
                </Link>
                <h1 className="mt-2 text-2xl font-black text-white sm:text-3xl">
                  Panel de Administración · Repuestos
                </h1>
                <p className="mt-1 text-sm text-zinc-400">
                  Edita precios en USD, stock y disponibilidad conectados en
                  vivo a Supabase.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={fetchParts}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-[#181B20] px-3.5 py-2 text-xs font-bold text-zinc-200 transition hover:border-[#F5B800]"
                >
                  <RefreshCw
                    className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                  />
                  <span>Recargar</span>
                </button>

                <button
                  type="button"
                  onClick={handleSeedInitialParts}
                  disabled={seeding}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#F5B800]/50 bg-[#F5B800]/10 px-3.5 py-2 text-xs font-bold text-[#F5B800] transition hover:bg-[#F5B800]/20"
                >
                  <Database className="h-3.5 w-3.5" />
                  <span>
                    {seeding ? "Cargando..." : "Cargar 4 repuestos iniciales"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowNewForm((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#F5B800] px-4 py-2 text-xs font-black text-black transition hover:bg-[#ffca28]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Nuevo repuesto</span>
                </button>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 rounded-md border border-zinc-700 bg-[#181B20] px-3.5 py-2 text-xs font-bold text-zinc-300 transition hover:border-red-500/60 hover:text-red-400"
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
                onSubmit={handleCreatePart}
                className="mt-6 rounded-2xl border border-[#F5B800]/40 bg-[#181B20] p-6"
              >
                <h2 className="text-base font-extrabold text-white">
                  Agregar nuevo repuesto
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      SKU *
                    </label>
                    <input
                      type="text"
                      required
                      value={newSku}
                      onChange={(e) => setNewSku(e.target.value)}
                      placeholder="BER-GEN-05"
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Nombre del repuesto *
                    </label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="Filtro de combustible separador de agua"
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Marca
                    </label>
                    <select
                      value={newBrand}
                      onChange={(e) =>
                        setNewBrand(e.target.value as PartItem["brand"])
                      }
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    >
                      {BRANDS.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Categoría
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) =>
                        setNewCategory(e.target.value as PartItem["category"])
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
                      Precio (USD)
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Stock
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={newStock}
                      onChange={(e) => setNewStock(e.target.value)}
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Disponibilidad
                    </label>
                    <select
                      value={newAvailability}
                      onChange={(e) =>
                        setNewAvailability(
                          e.target.value as PartItem["availability"],
                        )
                      }
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    >
                      {AVAILABILITY_OPTIONS.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      Descripción corta
                    </label>
                    <input
                      type="text"
                      value={newShortDesc}
                      onChange={(e) => setNewShortDesc(e.target.value)}
                      placeholder="Resumen técnico breve..."
                      className="w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3 py-2 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-1 block text-xs font-bold text-zinc-400">
                      URL de imagen (opcional)
                    </label>
                    <input
                      type="url"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                      placeholder="https://..."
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
                    {busySlug === "new"
                      ? "Guardando..."
                      : "Guardar en Supabase"}
                  </button>
                </div>
              </form>
            )}

            <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-800 bg-[#181B20]">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-zinc-800 bg-[#14171D] text-xs font-bold tracking-wider text-zinc-400 uppercase">
                    <tr>
                      <th className="px-4 py-3.5">SKU / Repuesto</th>
                      <th className="px-4 py-3.5">Marca</th>
                      <th className="px-4 py-3.5">Precio (USD)</th>
                      <th className="px-4 py-3.5">Stock</th>
                      <th className="px-4 py-3.5">Estado</th>
                      <th className="px-4 py-3.5 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-800">
                    {loading ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-4 py-10 text-center text-zinc-400"
                        >
                          Cargando inventario desde Supabase...
                        </td>
                      </tr>
                    ) : parts.length === 0 ? (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-4 py-10 text-center text-zinc-400"
                        >
                          Tu tabla en Supabase está vacía. Haz clic en{" "}
                          <strong className="text-[#F5B800]">
                            “Cargar 4 repuestos iniciales”
                          </strong>{" "}
                          arriba para poblarla al instante.
                        </td>
                      </tr>
                    ) : (
                      parts.map((part) => (
                        <tr key={part.slug} className="hover:bg-[#1E222A]/60">
                          <td className="px-4 py-3.5">
                            <span className="block font-mono text-xs text-[#F5B800]">
                              {part.sku}
                            </span>
                            <span className="font-bold text-white">
                              {part.name}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-zinc-300">
                            {part.brand}
                          </td>
                          <td className="px-4 py-3.5">
                            <input
                              type="number"
                              step="0.01"
                              min="0"
                              value={part.priceUsd}
                              onChange={(e) =>
                                updateLocalField(
                                  part.slug,
                                  "priceUsd",
                                  Number(e.target.value),
                                )
                              }
                              className="w-28 rounded border border-zinc-700 bg-[#0F1115] px-2.5 py-1.5 text-sm font-bold text-[#F5B800] focus:border-[#F5B800] focus:outline-none"
                            />
                          </td>
                          <td className="px-4 py-3.5">
                            <input
                              type="number"
                              min="0"
                              value={part.stock}
                              onChange={(e) =>
                                updateLocalField(
                                  part.slug,
                                  "stock",
                                  Number(e.target.value),
                                )
                              }
                              className="w-20 rounded border border-zinc-700 bg-[#0F1115] px-2.5 py-1.5 text-sm text-white focus:border-[#F5B800] focus:outline-none"
                            />
                          </td>
                          <td className="px-4 py-3.5">
                            <select
                              value={part.availability}
                              onChange={(e) =>
                                updateLocalField(
                                  part.slug,
                                  "availability",
                                  e.target.value as PartItem["availability"],
                                )
                              }
                              className="rounded border border-zinc-700 bg-[#0F1115] px-2.5 py-1.5 text-xs font-semibold text-white focus:border-[#F5B800] focus:outline-none"
                            >
                              {AVAILABILITY_OPTIONS.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="px-4 py-3.5 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleSaveRow(part)}
                                disabled={busySlug === part.slug}
                                title="Guardar cambios"
                                className="inline-flex items-center gap-1 rounded bg-[#F5B800] px-3 py-1.5 text-xs font-black text-black transition hover:bg-[#ffca28] disabled:opacity-50"
                              >
                                <Save className="h-3.5 w-3.5" />
                                <span>Guardar</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteRow(part)}
                                disabled={busySlug === part.slug}
                                title="Eliminar repuesto"
                                className="rounded border border-zinc-700 p-1.5 text-zinc-400 transition hover:border-red-500/60 hover:text-red-400"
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
