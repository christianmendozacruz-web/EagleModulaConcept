import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-brand-slate-950 via-brand-slate-900 to-brand-slate-950 py-20 lg:py-28">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/4 -z-10 h-96 w-96 rounded-full bg-brand-steel-500/10 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 -z-10 h-[500px] w-[500px] rounded-full bg-brand-gold-500/5 blur-3xl" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        {/* Navigation / Header Area */}
        <header className="flex justify-between items-center mb-16 animate-fade-in-up">
          <div className="flex items-center gap-3">
            {/* Eagle Logo Icon SVG */}
            <div className="relative p-2 bg-gradient-to-br from-brand-gold-400 to-brand-gold-600 rounded-lg shadow-lg">
              <svg
                className="w-8 h-8 text-brand-slate-950"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"
                />
              </svg>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white block">
                EAGLE
              </span>
              <span className="text-xs text-brand-gold-400 font-medium tracking-widest uppercase block -mt-1">
                Modular Concept
              </span>
            </div>
          </div>
          
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center justify-center px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-slate-950 shadow-lg hover:shadow-brand-gold-500/25"
          >
            Obtener Cotización
          </a>
        </header>

        {/* Main Hero Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Content */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left animate-fade-in-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-slate-900 border border-brand-slate-800 text-xs text-brand-gold-400 font-medium">
              <span className="h-2 w-2 rounded-full bg-brand-gold-500 animate-pulse" />
              Texas Housing Solution
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Construcción Modular <br />
              <span className="text-gradient-gold">en Estructura de Acero</span>
            </h1>

            <p className="text-lg md:text-xl text-brand-slate-300 max-w-2xl mx-auto lg:mx-0 font-light leading-relaxed">
              Viviendas y locales comerciales prefabricados de estructura de acero (<span className="text-brand-steel-300 font-semibold">Steel Framing</span>) duraderos, de alta resistencia y modernos. Rápido de construir y fácil de armar en cualquier parte de Texas.
            </p>

            <div className="p-5 rounded-2xl border border-brand-slate-800 bg-brand-slate-900/60 backdrop-blur-sm space-y-3">
              <p className="text-sm font-medium text-brand-gold-400 uppercase tracking-wider">
                Ventaja Competitiva
              </p>
              <p className="text-sm text-brand-slate-300 leading-relaxed">
                Nuestro modelo combina eficiencia constructiva, cumplimiento normativo y rapidez de ejecución, ofreciendo soluciones de vivienda de calidad, escalables y con alto potencial de rentabilidad para inversionistas.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300 bg-brand-gold-500 hover:bg-brand-gold-400 text-brand-slate-950 shadow-lg hover:shadow-brand-gold-500/20"
              >
                Iniciar Inversión
              </a>
              <a
                href="#proposal"
                className="inline-flex items-center justify-center px-8 py-4 rounded-xl text-base font-semibold transition-all duration-300 bg-brand-slate-900 hover:bg-brand-slate-800 border border-brand-slate-800 text-white"
              >
                Ver Planos y Modelos
              </a>
            </div>
          </div>

          {/* Graphic / Image Content */}
          <div className="lg:col-span-6 animate-fade-in-right relative flex justify-center">
            <div className="relative w-full max-w-lg lg:max-w-none aspect-square rounded-3xl overflow-hidden shadow-2xl border border-brand-slate-800">
              <Image
                src="/images/modular_house_render.png"
                alt="Rendering de Casa Modular Premium en Texas"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-slate-950/80 via-transparent to-transparent" />
              
              {/* Highlight Card Overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-brand-slate-950/80 border border-brand-slate-800 backdrop-blur-md flex justify-between items-center">
                <div>
                  <span className="text-xs text-brand-slate-400 block">Estructura Metálica</span>
                  <span className="text-sm font-semibold text-white block">Vida útil duplica a la madera</span>
                </div>
                <span className="text-xs font-bold text-brand-gold-400 px-2 py-1 rounded bg-brand-gold-500/10 border border-brand-gold-500/20">
                  +100 años
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
