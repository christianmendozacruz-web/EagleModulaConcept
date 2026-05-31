"use client";

import React, { useState } from "react";
import { z } from "zod";

const contactSchema = z.object({
  fullName: z.string().min(3, "El nombre debe tener al menos 3 caracteres"),
  email: z.string().email("Correo electrónico no válido"),
  phone: z.string().min(10, "El número de teléfono debe tener al menos 10 dígitos"),
  investmentTier: z.enum(["tier-1", "tier-2", "tier-3"], {
    errorMap: () => ({ message: "Seleccione un rango de inversión válido" }),
  }),
  message: z.string().min(10, "El mensaje debe tener al menos 10 caracteres"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    investmentTier: "tier-1",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear validation error on change
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus("idle");

    const validation = contactSchema.safeParse(formData);

    if (!validation.success) {
      const fieldErrors: Partial<Record<keyof ContactFormData, string>> = {};
      validation.error.errors.forEach((err) => {
        if (err.path[0]) {
          fieldErrors[err.path[0] as keyof ContactFormData] = err.message;
        }
      });
      setErrors(fieldErrors);
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validation.data),
      });

      if (!response.ok) {
        throw new Error("API submission failed");
      }

      setSubmitStatus("success");
      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        investmentTier: "tier-1",
        message: "",
      });
    } catch (error) {
      console.error("Submission error:", error);
      setSubmitStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 bg-brand-slate-950 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Information Column */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xs font-bold text-brand-gold-500 uppercase tracking-widest">
              Contacto y Cotización
            </h2>
            <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
              ¿Listo para Desarrollar su Proyecto en Texas?
            </p>
            <p className="text-brand-slate-350 leading-relaxed font-light">
              Complete el formulario para recibir un estudio de factibilidad técnica y financiera. Nuestro equipo comercial se comunicará en menos de 24 horas hábiles.
            </p>

            <div className="space-y-4 pt-6">
              <div className="flex gap-4 items-center">
                <div className="p-3 rounded-xl bg-brand-slate-900 border border-brand-slate-800 text-brand-gold-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs text-brand-slate-400 block">Teléfono de Soporte</span>
                  <a href="tel:+17372531818" className="text-base font-bold text-white hover:text-brand-gold-400">
                    +1 (737) 253-1818
                  </a>
                </div>
              </div>

              <div className="flex gap-4 items-center">
                <div className="p-3 rounded-xl bg-brand-slate-900 border border-brand-slate-800 text-brand-gold-400">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <span className="text-xs text-brand-slate-400 block">Correo Electrónico</span>
                  <a href="mailto:info@eaglemodular.com" className="text-base font-bold text-white hover:text-brand-gold-400">
                    info@eaglemodular.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-brand-slate-900 border border-brand-slate-800 shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Full Name */}
                <div className="space-y-2">
                  <label htmlFor="fullName" className="text-sm font-semibold text-white block">
                    Nombre Completo
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-brand-slate-950 border border-brand-slate-800 focus:border-brand-gold-500/50 text-white focus:outline-none transition-all duration-200"
                    required
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-400 mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Email and Phone Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-semibold text-white block">
                      Correo Electrónico
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-brand-slate-950 border border-brand-slate-800 focus:border-brand-gold-500/50 text-white focus:outline-none transition-all duration-200"
                      required
                    />
                    {errors.email && (
                      <p className="text-xs text-red-400 mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-semibold text-white block">
                      Número de Teléfono
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-brand-slate-950 border border-brand-slate-800 focus:border-brand-gold-500/50 text-white focus:outline-none transition-all duration-200"
                      placeholder="e.g. +1 (512) 555-0199"
                      required
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-400 mt-1">{errors.phone}</p>
                    )}
                  </div>
                </div>

                {/* Investment Range Select */}
                <div className="space-y-2">
                  <label htmlFor="investmentTier" className="text-sm font-semibold text-white block">
                    Rango de Inversión Estimado
                  </label>
                  <select
                    id="investmentTier"
                    name="investmentTier"
                    value={formData.investmentTier}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-brand-slate-950 border border-brand-slate-800 focus:border-brand-gold-500/50 text-white focus:outline-none transition-all duration-200"
                  >
                    <option value="tier-1">Desarrollo Individual ($160k - $500k USD)</option>
                    <option value="tier-2">Desarrollo Multi-unidad ($500k - $2M USD)</option>
                    <option value="tier-3">Comunidad Planificada (+$2M USD)</option>
                  </select>
                  {errors.investmentTier && (
                    <p className="text-xs text-red-400 mt-1">{errors.investmentTier}</p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-semibold text-white block">
                    Mensaje o Notas del Proyecto
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl bg-brand-slate-950 border border-brand-slate-800 focus:border-brand-gold-500/50 text-white focus:outline-none transition-all duration-200 resize-none"
                    placeholder="Detalles sobre ubicaciones deseadas, plazos y volumen de unidades..."
                    required
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400 mt-1">{errors.message}</p>
                  )}
                </div>

                {/* Status Messages */}
                {submitStatus === "success" && (
                  <div className="p-4 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm">
                    ✓ Formulario recibido exitosamente. Nos comunicaremos con usted a la brevedad.
                  </div>
                )}
                {submitStatus === "error" && (
                  <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                    ✗ Ocurrió un error al enviar el formulario. Por favor, intente de nuevo.
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl text-base font-semibold transition-all duration-300 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-slate-950 shadow-lg disabled:opacity-50"
                >
                  {isSubmitting ? "Enviando Solicitud..." : "Enviar Información del Proyecto"}
                </button>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
