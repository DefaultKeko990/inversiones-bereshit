import { MEDIA_ASSETS } from "@/lib/media";

export interface PartDimension {
  label: string;
  value: string;
}

export interface PartItem {
  slug: string;
  sku: string;
  name: string;
  category:
    | "Generadores y Motores"
    | "Sistemas Hidráulicos"
    | "Montacargas"
    | "Eléctrica y ECU"
    | "Cromo Duro y Transmisión";
  brand:
    | "Cummins"
    | "Caterpillar"
    | "Perkins"
    | "Volvo Penta"
    | "Isuzu"
    | "Multimarca";
  supplier: string;
  condition:
    | "Nuevo OEM"
    | "Reemplazo Certificado"
    | "Reconstruido / Rectificado";
  availability: "Disponible" | "Bajo Pedido" | "Agotado";
  priceUsd: number;
  stock: number;
  shortDescription: string;
  description: string;
  images: string[];
  dimensions: PartDimension[];
  compatibility: string[];
}

export const INITIAL_PARTS_CATALOG: PartItem[] = [
  {
    slug: "regulador-voltaje-avr-generador-industrial",
    sku: "BER-GEN-AVR-01",
    name: "Regulador Automático de Voltaje (AVR) para Planta Eléctrica",
    category: "Generadores y Motores",
    brand: "Cummins",
    supplier: "Inversiones Bereshit",
    condition: "Nuevo OEM",
    availability: "Disponible",
    priceUsd: 185,
    stock: 6,
    shortDescription:
      "Control preciso de excitación y estabilidad de tensión para grupos electrógenos diésel.",
    description:
      "Regulador automático de voltaje diseñado para mantener estable la salida del alternador ante variaciones de carga en plantas eléctricas industriales y comerciales. Incorpora protección contra subfrecuencia y ajuste fino de estabilidad.",
    images: [MEDIA_ASSETS.services.generators, MEDIA_ASSETS.heroGenerator],
    dimensions: [
      { label: "Dimensiones (L x A x P)", value: "165 x 120 x 65 mm" },
      { label: "Peso aproximado", value: "0.65 kg" },
      { label: "Rango de sensado", value: "170 - 520 VCA (50/60 Hz)" },
    ],
    compatibility: [
      "Plantas eléctricas diésel 100 - 1,000 kVA",
      "Configuraciones trifásicas y monofásicas",
    ],
  },
  {
    slug: "kit-sellos-cilindro-hidraulico-alta-presion",
    sku: "BER-HID-SL-04",
    name: "Kit de Sellos y Empaques para Cilindro Hidráulico de Alta Presión",
    category: "Sistemas Hidráulicos",
    brand: "Caterpillar",
    supplier: "Red de Aliados Hidráulicos",
    condition: "Reemplazo Certificado",
    availability: "Disponible",
    priceUsd: 140,
    stock: 10,
    shortDescription:
      "Juego completo de limpiadores, sellos de vástago, pistón y anillos de respaldo para alta presión.",
    description:
      "Kit de empaquetadura fabricado con elastómeros y polímeros de alta resistencia al desgaste, temperatura y aceites hidráulicos minerales. Ideal para reconstrucción de cilindros en maquinaria pesada y equipos industriales.",
    images: [MEDIA_ASSETS.services.hydraulics],
    dimensions: [
      { label: "Diámetro de vástago compatible", value: "63.5 mm (2.50 in)" },
      { label: "Diámetro de camisa compatible", value: "114.3 mm (4.50 in)" },
      { label: "Presión de trabajo", value: "Hasta 350 bar (5,000 PSI)" },
    ],
    compatibility: [
      "Cilindros de levante, inclinación y estabilizadores",
      "Maquinaria pesada y equipos de carga",
    ],
  },
  {
    slug: "sensor-presion-riel-modulo-ecu-motor-diesel",
    sku: "BER-ECU-SN-09",
    name: "Sensor de Presión y Arreglo de Control para Motor Diésel / ECU",
    category: "Eléctrica y ECU",
    brand: "Volvo Penta",
    supplier: "Inversiones Bereshit",
    condition: "Nuevo OEM",
    availability: "Bajo Pedido",
    priceUsd: 260,
    stock: 2,
    shortDescription:
      "Lectura rápida de señal hacia la unidad de control electrónico (ECU) en motores industriales.",
    description:
      "Componente electrónico de precisión para monitoreo continuo en motores diésel controlados por ECU. Reduce lecturas erráticas, fallas intermitentes y paradas de emergencia por señal inconsistente.",
    images: [MEDIA_ASSETS.services.electricalEcu],
    dimensions: [
      { label: "Rosca / Conexión", value: "M18 x 1.5 / Conector 3 pines" },
      { label: "Peso aproximado", value: "0.22 kg" },
      { label: "Rango térmico de operación", value: "-40 °C a +125 °C" },
    ],
    compatibility: [
      "Motores diésel electrónicos industriales y marinos",
      "Sujeto a validación de número de serie / ECU",
    ],
  },
  {
    slug: "rodillo-y-conjunto-mastil-montacargas-industrial",
    sku: "BER-MTG-RD-12",
    name: "Rodamiento y Conjunto de Mástil para Montacargas Industrial",
    category: "Montacargas",
    brand: "Isuzu",
    supplier: "Aliado Logística y Flota",
    condition: "Reemplazo Certificado",
    availability: "Disponible",
    priceUsd: 95,
    stock: 8,
    shortDescription:
      "Rodamiento de carga radial/axial para mástil de montacargas en operación continua de almacén.",
    description:
      "Diseñado para soportar cargas radiales severas y esfuerzos combinados en el carro y mástil de montacargas. Acero de alta dureza superficial para prolongar la vida útil en patios y centros de distribución.",
    images: [MEDIA_ASSETS.services.forklifts],
    dimensions: [
      { label: "Diámetro exterior", value: "110 mm" },
      { label: "Diámetro interior / eje", value: "35 mm" },
      { label: "Ancho total", value: "34 mm" },
    ],
    compatibility: [
      "Montacargas industriales 2.5 a 5 toneladas",
      "Verificación previa por serie de mástil",
    ],
  },
];

export function formatPriceUsd(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(price);
}

export function getPartBySlug(slug: string): PartItem | undefined {
  return INITIAL_PARTS_CATALOG.find((part) => part.slug === slug);
}

import { supabase, rowToPartItem, type PartRow } from "@/lib/supabase";

export async function fetchLiveParts(): Promise<PartItem[]> {
  const { data, error } = await supabase
    .from("parts")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error leyendo repuestos desde Supabase:", error.message);
    return INITIAL_PARTS_CATALOG;
  }

  return (data as PartRow[]).map(rowToPartItem);
}

export async function fetchLivePartBySlug(
  slug: string,
): Promise<PartItem | undefined> {
  const { data, error } = await supabase
    .from("parts")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error) {
    console.error("Error leyendo repuesto por slug:", error.message);
    return getPartBySlug(slug);
  }

  if (!data) {
    return undefined;
  }

  return rowToPartItem(data as PartRow);
}
