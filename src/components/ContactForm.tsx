"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, PhoneCall } from "lucide-react";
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

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // En la fase de CRM conectaremos aquí el envío POST hacia /api/leads (HubSpot).
    setSubmitted(true);
  };

  return (
    <div className="rounded-2xl border border-zinc-800 bg-[#181B20] p-6 sm:p-8">
      <h2 className="text-xl font-extrabold text-white sm:text-2xl">
        Solicitar Cotización o Inspección Técnica
      </h2>
      <p className="mt-2 text-sm text-zinc-300">
        Completa los datos de tu equipo o requerimiento y envíalos directamente
        a nuestro equipo comercial.
      </p>

      {submitted ? (
        <div className="mt-6 space-y-5 rounded-xl border border-[#F5B800]/40 bg-[#0F1115] p-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#F5B800]" />
            <div>
              <h3 className="text-base font-bold text-white">
                ¡Datos preparados para envío inmediato!
              </h3>
              <p className="mt-1 text-sm text-zinc-300">
                Para darte respuesta prioritaria, haz clic abajo para enviar tu
                ficha técnica directo a nuestro WhatsApp comercial con todos los
                datos ya cargados.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={composeWhatsAppSummary()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#F5B800] px-5 py-3 text-sm font-extrabold text-black transition hover:bg-[#ffca28]"
            >
              <PhoneCall className="h-4 w-4" />
              <span>Enviar ficha por WhatsApp ahora</span>
            </a>

            <button
              type="button"
              onClick={() => setSubmitted(false)}
              className="inline-flex items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 px-4 py-3 text-sm font-semibold text-zinc-200 transition hover:border-[#F5B800] hover:text-[#F5B800]"
            >
              Editar datos
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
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
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Carlos Mendoza"
                className="mt-1.5 w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#F5B800] focus:outline-none"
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
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Nombre de tu empresa"
                className="mt-1.5 w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#F5B800] focus:outline-none"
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
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ej. +58 412-0000000"
                className="mt-1.5 w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#F5B800] focus:outline-none"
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
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white focus:border-[#F5B800] focus:outline-none"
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
              value={equipment}
              onChange={(e) => setEquipment(e.target.value)}
              placeholder="Ej. Planta eléctrica Cummins 250 kVA / Montacargas Caterpillar"
              className="mt-1.5 w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#F5B800] focus:outline-none"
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
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Cuéntanos qué ocurre con el equipo, códigos de falla, ubicación del servicio o número de parte..."
              className="mt-1.5 w-full rounded-md border border-zinc-700 bg-[#0F1115] px-3.5 py-2.5 text-sm text-white placeholder-zinc-500 focus:border-[#F5B800] focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#F5B800] px-6 py-3.5 text-sm font-extrabold text-black transition hover:bg-[#ffca28] sm:w-auto"
          >
            <Send className="h-4 w-4" />
            <span>Preparar solicitud de cotización</span>
          </button>
        </form>
      )}
    </div>
  );
}
