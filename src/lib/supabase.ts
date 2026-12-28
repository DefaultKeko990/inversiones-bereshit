import { createClient } from "@supabase/supabase-js";
import type { PartItem, PartDimension } from "@/lib/parts";

const supabaseUrl =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://vrbjbndgoqvxlnauqtla.supabase.co";

const supabaseKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_4lif6Nvh0WazpIJAv28mAg_5CXgq5vl";

export const supabase = createClient(supabaseUrl, supabaseKey);

export interface PartRow {
  id?: string;
  slug: string;
  sku: string;
  name: string;
  category: PartItem["category"];
  brand: PartItem["brand"];
  supplier: string;
  condition: PartItem["condition"];
  availability: PartItem["availability"];
  price_usd: number;
  stock: number;
  short_description: string;
  description: string;
  images: string[];
  dimensions: PartDimension[];
  compatibility: string[];
  created_at?: string;
}

export function rowToPartItem(row: PartRow): PartItem {
  return {
    slug: row.slug,
    sku: row.sku,
    name: row.name,
    category: row.category,
    brand: row.brand,
    supplier: row.supplier,
    condition: row.condition,
    availability: row.availability,
    priceUsd: Number(row.price_usd),
    stock: Number(row.stock),
    shortDescription: row.short_description,
    description: row.description,
    images: Array.isArray(row.images) ? row.images : [],
    dimensions: Array.isArray(row.dimensions) ? row.dimensions : [],
    compatibility: Array.isArray(row.compatibility) ? row.compatibility : [],
  };
}

export function partItemToRow(part: PartItem): PartRow {
  return {
    slug: part.slug,
    sku: part.sku,
    name: part.name,
    category: part.category,
    brand: part.brand,
    supplier: part.supplier,
    condition: part.condition,
    availability: part.availability,
    price_usd: Number(part.priceUsd),
    stock: Number(part.stock),
    short_description: part.shortDescription,
    description: part.description,
    images: part.images,
    dimensions: part.dimensions,
    compatibility: part.compatibility,
  };
}
