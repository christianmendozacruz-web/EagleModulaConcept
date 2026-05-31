"use client";

import { useState } from "react";
import Image from "next/image";

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<"fachadas" | "planta-baja" | "planta-alta">("fachadas");

  const galleries = {
    fachadas: [
      {
        title: "Fachada Moderna Tipo A",
        subtitle: "Con balcón volado y cochera techada de vigas de acero.",
        tag: "Premium",
        img: "/images/modular_house_render.png"
      },
      {
        title: "Fachada Moderna Tipo B",
        subtitle: "Sin balcón exterior y cochera abierta de concreto pulido.",
        tag: "Eficiente",
        img: "/images/modular_house_render.png" // using the render as preview
      }
    ],
    "planta-baja": [
      {
        title: "Sala y Comedor Integrados",
        subtitle: "Concepto de planta abierta con amplios ventanales y luz natural.",
        tag: "Planta Baja",
        img: "/images/modular_house_render.png"
      },
      {
        title: "Cocina con Barra Desayunadora",
        subtitle: "Cubiertas de cuarzo y gabinetes modulares empotrados.",
        tag: "Planta Baja",
        img: "/images/modular_house_render.png"
      }
    ],
    "planta-alta": [
      {
        title: "Recámara Principal",
        subtitle: "Baño completo en suite y vestidor tipo walk-in closet.",
        tag: "Planta Alta",
        img: "/images/modular_house_render.png"
      },
      {
        title: "Recámaras Secundarias",
        subtitle: "Habitaciones amplias con clósets empotrados y excelente ventilación.",
        tag: "Planta Alta",
        img: "/images/modular_house_render.png"
      }
    ]
  };

  return (
    <section className="py-20 bg-brand-slate-900 border-y border-brand-slate-800 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-brand-gold-500 uppercase tracking-widest">
            Showroom Virtual
          </h2>
          <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Galería y Acabados de la Residencia
          </p>
          <div className="w-16 h-1 bg-brand-gold-500 mx-auto rounded-full" />
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1.5 rounded-2xl bg-brand-slate-950 border border-brand-slate-800">
            <button
              onClick={() => setActiveTab("fachadas")}
              className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === "fachadas"
                  ? "bg-brand-gold-500 text-brand-slate-950 shadow-md"
                  : "text-brand-slate-400 hover:text-white"
              }`}
            >
              Fachadas Disponibles
            </button>
            <button
              onClick={() => setActiveTab("planta-baja")}
              className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === "planta-baja"
                  ? "bg-brand-gold-500 text-brand-slate-950 shadow-md"
                  : "text-brand-slate-400 hover:text-white"
              }`}
            >
              Interiores Planta Baja
            </button>
            <button
              onClick={() => setActiveTab("planta-alta")}
              className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                activeTab === "planta-alta"
                  ? "bg-brand-gold-500 text-brand-slate-950 shadow-md"
                  : "text-brand-slate-400 hover:text-white"
              }`}
            >
              Interiores Planta Alta
            </button>
          </div>
        </div>

        {/* Gallery Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {galleries[activeTab].map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-3xl border border-brand-slate-800 bg-brand-slate-950 shadow-xl flex flex-col justify-between"
            >
              {/* Image Container with Hover Zoom */}
              <div className="relative aspect-[16/10] overflow-hidden w-full">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                
                {/* Category Badge overlay */}
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 text-xs font-semibold rounded-full bg-brand-slate-950/80 border border-brand-slate-800 text-brand-gold-400 backdrop-blur-sm">
                    {item.tag}
                  </span>
                </div>
              </div>

              {/* Text Card Detail */}
              <div className="p-6 space-y-2 border-t border-brand-slate-800">
                <h3 className="text-xl font-bold text-white group-hover:text-brand-gold-400 transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-slate-400 leading-relaxed font-light">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
