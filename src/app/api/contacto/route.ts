import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

type InspectionPayload = {
  fullName?: string;
  company?: string;
  phone?: string;
  email?: string;
  location?: string;
  equipmentType?: string;
  preferredDate?: string;
  details?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InspectionPayload;

    const fullName = body.fullName?.trim() ?? "";
    const company = body.company?.trim() ?? "";
    const phone = body.phone?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const location = body.location?.trim() ?? "Por coordinar";
    const equipmentType = body.equipmentType?.trim() ?? "";
    const preferredDate = body.preferredDate?.trim() ?? "";
    const details = body.details?.trim() ?? "";

    if (!fullName || !phone || !equipmentType || !details) {
      return NextResponse.json(
        { error: "Completa nombre, teléfono, especialidad/equipo y detalle." },
        { status: 400 },
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

    if (!supabaseUrl || !supabaseKey) {
      return NextResponse.json(
        { error: "Faltan credenciales públicas de Supabase en el servidor." },
        { status: 500 },
      );
    }

    const supabase = createClient(supabaseUrl, supabaseKey);
    const requestId = crypto.randomUUID();

    const { error: dbError } = await supabase
      .from("inspection_requests")
      .insert({
        id: requestId,
        full_name: fullName,
        company: company || null,
        phone,
        email: email || null,
        location,
        equipment_type: equipmentType,
        preferred_date: preferredDate || null,
        details,
      });

    if (dbError) {
      console.error("Error insertando en Supabase:", dbError);
      return NextResponse.json(
        { error: "No se pudo registrar la solicitud en Supabase." },
        { status: 500 },
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    const notifyEmail = process.env.CONTACT_NOTIFICATION_EMAIL;

    if (resendKey && notifyEmail) {
      const emailResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Inversiones Bereshit <onboarding@resend.dev>",
          to: [notifyEmail],
          reply_to: email || undefined,
          subject: `Nueva Inspección Técnica: ${equipmentType} — ${fullName}`,
          text: [
            `Solicitud ID: ${requestId}`,
            `Cliente: ${fullName}`,
            `Empresa: ${company || "No indicada"}`,
            `Teléfono: ${phone}`,
            `Correo: ${email || "No indicado"}`,
            `Ubicación: ${location}`,
            `Equipo / Servicio: ${equipmentType}`,
            `Fecha preferida: ${preferredDate || "Por coordinar"}`,
            ``,
            `Detalle técnico:`,
            details,
          ].join("\n"),
        }),
      });

      if (!emailResponse.ok) {
        console.error(
          "Error enviando correo en Resend:",
          await emailResponse.text(),
        );
        return NextResponse.json(
          {
            ok: true,
            id: requestId,
            warning:
              "La solicitud quedó guardada en Supabase, pero falló el envío de correo en Resend.",
          },
          { status: 201 },
        );
      }
    }

    return NextResponse.json(
      { ok: true, id: requestId, message: "Solicitud registrada." },
      { status: 201 },
    );
  } catch (err) {
    console.error("Error inesperado en /api/contacto:", err);
    return NextResponse.json(
      { error: "Error inesperado al procesar la solicitud." },
      { status: 500 },
    );
  }
}
