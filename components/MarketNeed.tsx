export default function MarketNeed() {
  const points = [
    {
      title: "Demanda Municipal Formal",
      description: "Las ciudades donde operamos han manifestado formalmente la necesidad de un número específico de viviendas nuevas."
    },
    {
      title: "Oportunidad de Desarrollo Sólido",
      description: "Esta demanda representa una oportunidad sólida y constante para el desarrollo de proyectos habitacionales bien estructurados."
    },
    {
      title: "Mitigación del Riesgo",
      description: "Eagle Modular Concept desarrolla sus proyectos alineados a estas necesidades reales, reduciendo significativamente riesgos de colocación y vacantes."
    }
  ];

  return (
    <section className="py-20 bg-brand-slate-900 border-y border-brand-slate-800 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-brand-gold-500 uppercase tracking-widest">
            Estudio de Mercado y Oportunidad
          </h2>
          <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Necesidad de Vivienda en Texas y Ciudades en Desarrollo
          </p>
          <div className="w-16 h-1 bg-brand-gold-500 mx-auto rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Texas Flag / Stat Visual */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="w-full max-w-md p-8 rounded-3xl bg-brand-slate-950 border border-brand-slate-800 relative overflow-hidden flex flex-col justify-between aspect-square">
              {/* Texas Silhouette Watermark SVG */}
              <div className="absolute right-0 bottom-0 opacity-5 w-72 h-72 text-white">
                <svg viewBox="0 0 100 100" fill="currentColor">
                  <path d="M10,40 L30,40 L40,10 L70,10 L70,30 L90,45 L70,85 L40,85 L20,70 L10,70 Z" />
                </svg>
              </div>

              <div className="space-y-6 z-10">
                <span className="text-sm font-semibold text-brand-steel-400 uppercase tracking-wider block">
                  Situación de Vivienda
                </span>
                <p className="text-5xl font-black text-white">
                  +450,000
                </p>
                <p className="text-lg text-brand-slate-300 font-medium">
                  Viviendas accesibles en déficit histórico en el estado de Texas.
                </p>
              </div>

              <div className="pt-6 border-t border-brand-slate-800 z-10">
                <p className="text-sm text-brand-slate-400 leading-relaxed">
                  El incremento de la demanda y el alza desmedida en los costos de construcción tradicional han agravado la situación de vivienda accesible en los centros de crecimiento e industriales de Texas.
                </p>
              </div>
            </div>
          </div>

          {/* Core Copy and List */}
          <div className="lg:col-span-7 space-y-8">
            <p className="text-lg text-brand-slate-300 leading-relaxed">
              El estado de Texas enfrenta un déficit significativo de vivienda, impulsado por el crecimiento poblacional acelerado, la llegada de nuevas industrias por nearshoring y la falta de oferta habitacional accesible.
            </p>

            <div className="space-y-6">
              {points.map((point, index) => (
                <div key={index} className="flex gap-4 p-5 rounded-2xl bg-brand-slate-950/60 border border-brand-slate-800/80 hover:border-brand-steel-500/20 transition-all duration-300">
                  <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-brand-steel-500/10 text-brand-steel-400 font-semibold text-sm">
                    {index + 1}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-semibold text-white">
                      {point.title}
                    </h3>
                    <p className="text-sm text-brand-slate-400 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
