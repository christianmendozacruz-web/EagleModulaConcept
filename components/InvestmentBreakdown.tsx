export default function InvestmentBreakdown() {
  const breakdownItems = [
    {
      title: "Costo Edificación",
      calculation: "1,600 pies² a $90 USD/pie²",
      amount: "$144,000 USD",
      details: "Estructura metálica (Steel Framing), aislamiento, instalaciones y acabados completos."
    },
    {
      title: "Permisos de Proyecto",
      calculation: "Ingeniería, Permisos y Diseño",
      amount: "$10,750 USD",
      details: "Estudios de suelo, planos certificados e ingeniería civil aprobada por el condado."
    },
    {
      title: "Terreno Promedio",
      calculation: "Comunidad / Zona Texas",
      amount: "$8,500 USD",
      details: "Adquisición promedio de lote urbanizado dentro de desarrollos de comunidades."
    }
  ];

  const summaryMetrics = [
    { label: "Retorno de Inversión", value: "15% - 20% anual" },
    { label: "Tiempo de Entrega", value: "4 - 6 meses" },
    { label: "Plusvalía Estimada", value: "10% - 12% anual" },
    { label: "Vida Útil", value: "Más de 100 años" }
  ];

  const includedServices = [
    "Preparación del terreno y cimentación de concreto",
    "Estructura principal de acero (Steel Framing) galvanizado",
    "Muros exteriores con paneles termoacústicos",
    "Instalación eléctrica residencial completa y canalizaciones",
    "Instalación hidrosanitaria con conexiones y descargas directas",
    "Aislamiento térmico de alta densidad (ahorro energético)",
    "Acabados interiores de yeso y pintura premium",
    "Pisos vinílicos/cerámicos de alto tráfico",
    "Baños completos con grifería y sanitarios de bajo consumo",
    "Cocina moderna con tarja instalada",
    "Boiler y sistema de aire acondicionado central/minisplits",
    "Iluminación LED interior y exterior integrada",
    "Cochera de concreto y jardinería frontal básica"
  ];

  return (
    <section className="py-20 bg-brand-slate-950 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-brand-gold-500 uppercase tracking-widest">
            Viabilidad Financiera
          </h2>
          <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Desglose de Construcción y Costos de Inversión
          </p>
          <div className="w-16 h-1 bg-brand-gold-500 mx-auto rounded-full" />
        </div>

        {/* Investment Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Cost Items Grid */}
          <div className="lg:col-span-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {breakdownItems.map((item, index) => (
                <div
                  key={index}
                  className="p-6 rounded-2xl bg-brand-slate-900 border border-brand-slate-800 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <span className="text-xs text-brand-slate-400 block uppercase tracking-wider">
                      {item.title}
                    </span>
                    <span className="text-sm font-semibold text-brand-steel-400 block">
                      {item.calculation}
                    </span>
                  </div>
                  <div className="my-6">
                    <span className="text-3xl font-bold text-white block">
                      {item.amount}
                    </span>
                  </div>
                  <p className="text-xs text-brand-slate-400 leading-relaxed">
                    {item.details}
                  </p>
                </div>
              ))}
            </div>

            {/* Total General Banner */}
            <div className="p-8 rounded-2xl bg-gradient-to-r from-brand-slate-900 via-brand-slate-900 to-brand-gold-950/20 border border-brand-gold-500/20 flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <span className="text-xs text-brand-gold-400 font-bold uppercase tracking-wider block">
                  Cálculo Consolidado
                </span>
                <span className="text-2xl font-bold text-white block mt-1">
                  TOTAL GENERAL DEL PROYECTO
                </span>
              </div>
              <div className="text-right">
                <span className="text-4xl font-black text-brand-gold-400 block">
                  $163,250 USD
                </span>
                <span className="text-xs text-brand-slate-400 block mt-1">
                  Todo Incluido (Llave en mano)
                </span>
              </div>
            </div>

            {/* What is included checklist */}
            <div className="p-6 rounded-2xl bg-brand-slate-900 border border-brand-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-white">
                Incluye Construcción Completa
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {includedServices.map((service, index) => (
                  <div key={index} className="flex gap-2.5 items-start">
                    <svg
                      className="w-4 h-4 text-brand-gold-500 mt-1 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-brand-slate-300">
                      {service}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Investment ROI Summary Cards */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-8 rounded-3xl bg-brand-slate-900 border border-brand-slate-800 space-y-6">
              <h3 className="text-xl font-bold text-white tracking-tight border-b border-brand-slate-800 pb-4">
                Resumen de Proyección
              </h3>

              <div className="space-y-6">
                {summaryMetrics.map((metric, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <span className="text-sm text-brand-slate-400 block">
                      {metric.label}
                    </span>
                    <span className="text-lg font-bold text-white block">
                      {metric.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <a
                  href="#contact"
                  className="w-full inline-flex items-center justify-center px-6 py-4 rounded-xl text-sm font-semibold transition-all duration-300 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-slate-950 shadow-lg"
                >
                  Solicitar Dossier Financiero
                </a>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-brand-steel-950/20 border border-brand-steel-800/30">
              <span className="text-xs font-bold text-brand-steel-400 uppercase tracking-widest block mb-2">
                Respaldo Legal
              </span>
              <p className="text-xs text-brand-slate-400 leading-relaxed">
                Todas las proyecciones están calculadas en base a los valores históricos de arrendamiento y venta residencial en el estado de Texas, ajustadas por inflación y costos locales de mano de obra del 2026.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
