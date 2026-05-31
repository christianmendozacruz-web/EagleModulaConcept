import Image from "next/image";

export default function HousingProposal() {
  const specs = [
    { label: "Construcción Interior", value: "1,600 pies²" },
    { label: "Balcones Techados (Under Roof)", value: "246 pies²" },
    { label: "Área Total Construida", value: "1,846 pies²" },
    { label: "Recámaras", value: "3 Habitaciones" },
    { label: "Baños Completos", value: "2 Baños" },
    { label: "Estructura Principal", value: "Acero (Steel Framing)" }
  ];

  return (
    <section id="proposal" className="py-20 bg-brand-slate-900 border-t border-brand-slate-800 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-brand-gold-500 uppercase tracking-widest">
            Modelos de Vivienda
          </h2>
          <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Propuesta de Vivienda Unifamiliar
          </p>
          <p className="text-sm text-brand-slate-400">
            Presentación de planos arquitectónicos y constructivos de las viviendas modulares. Diseños enfocados en funcionalidad, eficiencia de costos y rápida construcción.
          </p>
          <div className="w-16 h-1 bg-brand-gold-500 mx-auto rounded-full" />
        </div>

        {/* Content Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text / Info Panel */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="text-2xl font-bold text-white leading-snug">
              Comodidad, Estilo y Durabilidad Superior
            </h3>
            
            <p className="text-brand-slate-300 font-light leading-relaxed">
              Descubre un hogar diseñado para ofrecer comodidad, estilo y durabilidad superior. Esta residencia cuenta con <strong className="text-white font-semibold">1,600 pies cuadrados de construcción interior</strong>, cuidadosamente distribuidos para maximizar la funcionalidad y el confort.
            </p>

            <p className="text-brand-slate-300 font-light leading-relaxed">
              Además, incorpora <strong className="text-white font-semibold">246 pies cuadrados de balcones techados (under roof)</strong>, creando espacios ideales para convivir, relajarse y disfrutar el exterior con total comodidad y resguardo solar.
            </p>

            <div className="p-6 rounded-2xl bg-brand-slate-950 border border-brand-slate-800 space-y-3">
              <span className="text-xs font-bold text-brand-gold-400 uppercase tracking-wider block">
                Estructura Metálica vs. Madera
              </span>
              <p className="text-sm text-brand-slate-300 leading-relaxed">
                Uno de los mayores diferenciales de esta vivienda es su estructura metálica, la cual ofrece <strong className="text-white font-semibold">más del doble de vida útil</strong> en comparación con una casa tradicional de madera, además de mayor resistencia estructural, menor mantenimiento y mejor desempeño ante condiciones climáticas extremas.
              </p>
            </div>

            <p className="text-sm text-brand-steel-400 italic">
              * Adaptabilidad de los modelos de vivienda según los requerimientos específicos de cada ciudad donde operamos.
            </p>

            {/* Spec Matrix Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
              {specs.map((spec, index) => (
                <div key={index} className="p-4 rounded-xl bg-brand-slate-950 border border-brand-slate-800 text-center">
                  <span className="text-2xl font-bold text-white block">
                    {spec.value}
                  </span>
                  <span className="text-xs text-brand-slate-400 block mt-1">
                    {spec.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Blueprint Graphic */}
          <div className="lg:col-span-6">
            <div className="relative w-full aspect-square rounded-3xl overflow-hidden shadow-2xl border border-brand-slate-800 bg-white p-4">
              <div className="relative w-full h-full">
                <Image
                  src="/images/modular_blueprints.png"
                  alt="Plano Arquitectónico y Estructural de Vivienda Modular Steel Framing"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                />
              </div>
            </div>
            <span className="text-center block text-xs text-brand-slate-500 mt-3">
              Plano de referencia técnica y corte estructural de Steel Framing.
            </span>
          </div>

        </div>

      </div>
    </section>
  );
}
