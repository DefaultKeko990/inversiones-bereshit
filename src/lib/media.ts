// Centraliza las URLs de imágenes y logo alojados en tu servidor o CDN.
// Cuando subas tus fotos reales al servidor, solo reemplazas estos enlaces aquí.
export const MEDIA_ASSETS = {
  logo: "https://vrbjbndgoqvxlnauqtla.supabase.co/storage/v1/object/public/media/logo.png",
  heroGenerator:
    "https://vrbjbndgoqvxlnauqtla.supabase.co/storage/v1/object/public/media/generador.jpg",
  services: {
    generators:
      "https://vrbjbndgoqvxlnauqtla.supabase.co/storage/v1/object/public/media/planta-electrica.jpg",
    forklifts:
      "https://vrbjbndgoqvxlnauqtla.supabase.co/storage/v1/object/public/media/montacargas.jpg",
    hydraulics:
      "https://vrbjbndgoqvxlnauqtla.supabase.co/storage/v1/object/public/media/cilindros-hidraulicos.jpg",
    pneumaticsHydrostatics:
      "https://TU-SERVIDOR-O-CDN.com/inversiones-bereshit/neumatica-hidrostatica.jpg",
    electricalEcu:
      "https://vrbjbndgoqvxlnauqtla.supabase.co/storage/v1/object/public/media/AutomaticTransferSwitch.jpg",
    hardChromeParts:
      "https://vrbjbndgoqvxlnauqtla.supabase.co/storage/v1/object/public/media/cromo-duro.jpg",
  },
} as const;
