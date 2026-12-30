import { supabase } from "@/lib/supabase";

export type MachineryCategory =
  | "Generadores Eléctricos"
  | "Grúas y Elevación"
  | "Montacargas"
  | "Construcción";

export type MachineryStatus = "Disponible" | "Reservado" | "Vendido";

export interface MachinerySpec {
  label: string;
  value: string;
}

export interface MachineryItem {
  id?: string;
  slug: string;
  code: string;
  title: string;
  category: MachineryCategory;
  brand: string;
  model: string;
  year: number | null;
  hours: number | null;
  condition: string;
  location: string;
  status: MachineryStatus;
  priceUsd: number | null;
  shortDescription: string;
  description: string;
  specs: MachinerySpec[];
  images: string[];
}

export interface MachineryRow {
  id?: string;
  slug: string;
  code: string;
  title: string;
  category: MachineryCategory;
  brand: string;
  model: string;
  year: number | null;
  hours: number | null;
  condition: string;
  location: string;
  status: MachineryStatus;
  price_usd: number | string | null;
  short_description: string;
  description: string;
  specs: MachinerySpec[] | null;
  images: string[] | null;
  created_at?: string;
}

export function formatMachineryPrice(priceUsd: number | null): string {
  if (priceUsd === null || priceUsd <= 0) {
    return "Consultar / Cotizar";
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(priceUsd);
}

export function rowToMachineryItem(row: MachineryRow): MachineryItem {
  return {
    id: row.id,
    slug: row.slug,
    code: row.code,
    title: row.title,
    category: row.category,
    brand: row.brand,
    model: row.model || "",
    year: row.year ?? null,
    hours: row.hours ?? null,
    condition: row.condition || "Usado en buen estado",
    location: row.location || "Venezuela / Bajo Importación",
    status: row.status || "Disponible",
    priceUsd:
      row.price_usd === null || row.price_usd === ""
        ? null
        : Number(row.price_usd),
    shortDescription: row.short_description || "",
    description: row.description || "",
    specs: Array.isArray(row.specs) ? row.specs : [],
    images: Array.isArray(row.images) ? row.images : [],
  };
}

export function machineryItemToRow(item: MachineryItem): MachineryRow {
  return {
    slug: item.slug,
    code: item.code,
    title: item.title,
    category: item.category,
    brand: item.brand,
    model: item.model,
    year: item.year,
    hours: item.hours,
    condition: item.condition,
    location: item.location,
    status: item.status,
    price_usd: item.priceUsd,
    short_description: item.shortDescription,
    description: item.description,
    specs: item.specs,
    images: item.images,
  };
}

export async function fetchLiveMachinery(): Promise<MachineryItem[]> {
  const { data, error } = await supabase
    .from("machinery")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error leyendo maquinaria desde Supabase:", error.message);
    return [];
  }

  return (data as MachineryRow[]).map(rowToMachineryItem);
}

export async function fetchLiveMachineryBySlug(
  slug: string,
): Promise<MachineryItem | undefined> {
  const { data, error } = await supabase
    .from("machinery")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("Error leyendo equipo por slug:", error.message);
    return undefined;
  }

  if (!data) {
    return undefined;
  }

  return rowToMachineryItem(data as MachineryRow);
}
