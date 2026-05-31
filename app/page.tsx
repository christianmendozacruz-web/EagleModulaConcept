import Hero from "@/components/Hero";
import MarketNeed from "@/components/MarketNeed";
import RegulatoryCompliance from "@/components/RegulatoryCompliance";
import HousingProposal from "@/components/HousingProposal";
import InvestmentBreakdown from "@/components/InvestmentBreakdown";
import Gallery from "@/components/Gallery";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  return (
    <>
      <main className="flex-grow">
        {/* LCP Optimized Hero Section */}
        <Hero />

        {/* Market need analysis */}
        <MarketNeed />

        {/* Technical regulatory compliance */}
        <RegulatoryCompliance />

        {/* Home specifications & structural differences */}
        <HousingProposal />

        {/* Interactive breakdown & prices */}
        <InvestmentBreakdown />

        {/* Showroom Tab Layout */}
        <Gallery />

        {/* Lead Capture and Webhook submission */}
        <ContactForm />
      </main>

      {/* Footer Section */}
      <footer className="bg-brand-slate-950 border-t border-brand-slate-900 py-12">
        <div className="container mx-auto px-4 md:px-8 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 border-b border-brand-slate-900 pb-8 mb-8">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-brand-slate-900 border border-brand-slate-800 rounded-lg">
                <svg
                  className="w-6 h-6 text-brand-gold-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"
                  />
                </svg>
              </div>
              <div>
                <span className="text-lg font-bold text-white block">EAGLE</span>
                <span className="text-xs text-brand-gold-400 font-semibold tracking-wider block -mt-1">
                  Modular Concept
                </span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-6 text-sm text-brand-slate-400">
              <a href="#proposal" className="hover:text-white transition-colors duration-200">
                Modelos de Vivienda
              </a>
              <a href="#contact" className="hover:text-white transition-colors duration-200">
                Cotización
              </a>
              <a href="tel:+17372531818" className="hover:text-white transition-colors duration-200">
                Soporte: +1 (737) 253-1818
              </a>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-brand-slate-500">
            <p>© {new Date().getFullYear()} Eagle Modular Concept. Todos los derechos reservados.</p>
            <p>Inversión segura y rentable en el mercado inmobiliario de Texas. Construimos tu futuro con la solidez del acero.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
