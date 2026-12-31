import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getAdminSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceKey) {
    return null;
  }

  return createClient(url, serviceKey, {
    auth: { persistSession: false },
  });
}

export async function GET() {
  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: "Falta SUPABASE_SERVICE_ROLE_KEY en el servidor." },
      { status: 500 },
    );
  }

  const { data, error } = await supabase
    .from("inspection_requests")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error leyendo solicitudes:", error);
    return NextResponse.json(
      { error: "No se pudieron cargar las solicitudes." },
      { status: 500 },
    );
  }

  return NextResponse.json({ items: data ?? [] });
}

export async function PATCH(request: Request) {
  const supabase = getAdminSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: "Falta SUPABASE_SERVICE_ROLE_KEY en el servidor." },
      { status: 500 },
    );
  }

  try {
    const body = (await request.json()) as { id?: string; status?: string };
    const id = body.id?.trim();
    const status = body.status?.trim();

    if (!id || !status) {
      return NextResponse.json(
        { error: "Faltan id o status." },
        { status: 400 },
      );
    }

    const { error } = await supabase
      .from("inspection_requests")
      .update({ status })
      .eq("id", id);

    if (error) {
      console.error("Error actualizando estado:", error);
      return NextResponse.json(
        { error: "No se pudo actualizar el estado." },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }
}
