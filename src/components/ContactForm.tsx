"use client";

import { useState, type FormEvent } from "react";
import {
  Send,
  CheckCircle2,
  PhoneCall,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const SERVICE_OPTIONS = [
  "Generadores y Plantas Eléctricas",
  "Sistemas Hidráulicos",
  "Sistemas Neumáticos e Hidrostáticos",
  "Montacargas",
  "Parte Eléctrica y Programación de ECU",
  "Cromo Duro y Suministro de Repuestos",
  "Otro requerimiento técnico",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [equipment, setEquipment] = useState("");
  const [details, setDetails] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const composeWhatsAppSummary = () => {
    const lines = [
      "Hola Inversiones Bereshit, solicito cotización técnica:",
      name ? `• Nombre: ${name}` : "",
      company ? `• Empresa: ${company}` : "",
      phone ? `• Teléfono: ${phone}` : "",
      `• Especialidad: ${service}`,
      equipment ? `• Equipo / Marca / Modelo: ${equipment}` : "",
      details ? `• Detalle / Falla: ${details}` : "",
    ].filter(Boolean);

    return buildWhatsAppUrl(lines.join("\n"));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: name,
          company,
          phone,
          location: "Por coordinar",
          equipmentType: equipment ? `${service} — ${equipment}` : service,
          details,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMsg(
          data?.error ||
            "No pudimos enviar tu solicitud. Intenta de nuevo o escríbenos por WhatsApp.",
        );
        return;
      }

      setSubmitted(true);
    } catch {
      setErrorMsg(
        "Ocurrió un error de conexión. Intenta nuevamente o escríbenos directo por WhatsApp.",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMsg(null);
    setName("");
    setCompany("");
    setPhone("");
    setService(SERVICE_OPTIONS[0]);
    setEquipment("");
    setDetails("");
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-[#181B20] p-6 sm:p-8">
      <h2 className="text-xl font-extrabold text-white sm:text-2xl">
        Solicitar Cotización o Inspección Técnica
      </h2>
      <p className="mt-2 text-sm text-zinc-300">
        Completa los datos de tu equipo o requerimiento y los recibiremos
        directamente en nuestro correo comercial.
      </p>

      {submitted ? (
        <div className="mt-6 space-y-5 rounded-xl border border-[#F5B800]/40 bg-[#0F1115] p-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#F5B800]" />
            <div>
              <h3 className="text-base font-bold text-white">
                ¡Solicitud enviada con éxito!
              </h3>
              <p className="mt-1 text-sm text-zinc-300">
                Ya recibimos tu requerimiento técnico. Nuestro equipo se pondrá
                en contacto contigo muy pronto al número{" "}
                <span className="font-semibold text-white">{phone}</span>.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={composeWhatsAppSummary()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#F5B800]/60 bg-[#F5B800]/10 px-5 py-3 text-sm font-extrabold text-[#F5B800] transition hover:bg-[#F5B800]/20"
            >
              <PhoneCall className="h-4 w-4" />
              <span>¿Urgente? Escribir también por WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm font-semibold text-zinc-200 transition hover:border-[#F5B800] hover:text-[#F5B800]"
            >
              Enviar otra solicitud
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {errorMsg && (
            <div className="flex items-start gap-2.5 rounded-md border border-red-500/40 bg-red-500/10 p-3.5 text-sm text-red-200">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="block text-xs font-bold tracking-wide text-zinc-300 uppercase"
              >
                Nombre y Apellido *
              </label>
              <input
                id="name"
                type="text"
                required
                disabled={loading}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Carlos Mendoza"
                className="mt-1.5 w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#F5B800] focus:outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="company"
                className="block text-xs font-bold tracking-wide text-zinc-300 uppercase"
              >
                Empresa (Opcional)
              </label>
              <input
                id="company"
                type="text"
                disabled={loading}
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Nombre de tu empresa"
                className="mt-1.5 w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#F5B800] focus:outline-none disabled:opacity-60"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="phone"
                className="block text-xs font-bold tracking-wide text-zinc-300 uppercase"
              >
                Teléfono / WhatsApp *
              </label>
              <input
                id="phone"
                type="tel"
                required
                disabled={loading}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ej. +58 412-0000000"
                className="mt-1.5 w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#F5B800] focus:outline-none disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="service"
                className="block text-xs font-bold tracking-wide text-zinc-300 uppercase"
              >
                Especialidad Requerida *
              </label>
              <select
                id="service"
                disabled={loading}
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white focus:border-[#F5B800] focus:outline-none disabled:opacity-60"
              >
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="equipment"
              className="block text-xs font-bold tracking-wide text-zinc-300 uppercase"
            >
              Equipo, Marca y Modelo
            </label>
            <input
              id="equipment"
              type="text"
              disabled={loading}
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
              placeholder="Ej. Planta eléctrica Cummins 250 kVA / Montacargas Caterpillar"
              className="mt-1.5 w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#F5B800] focus:outline-none disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="details"
              className="block text-xs font-bold tracking-wide text-zinc-300 uppercase"
            >
              Descripción de la falla o repuesto solicitado *
            </label>
            <textarea
              id="details"
              rows={4}
              required
              disabled={loading}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Cuéntanos qué ocurre con el equipo, códigos de falla, ubicación del servicio o número de parte..."
              className="mt-1.5 w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#F5B800] focus:outline-none disabled:opacity-60"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F5B800] px-6 py-3.5 text-sm font-extrabold text-black transition hover:bg-[#ffca28] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Enviando solicitud...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                <span>Enviar solicitud de cotización</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
