import { CheckCircle2, Shield, ScrollText, Calendar } from "lucide-react";

export default function RegulatoryCompliance() {
  const complianceItems = [
    {
      icon: <ScrollText className="w-6 h-6 text-brand-gold-500" />,
      title: "Permisos y Licencias de Construcción",
      description: "Toda la documentación, permisos municipales y licencias de edificación se encuentran al día y en total regla."
    },
    {
      icon: <CheckCircle2 className="w-6 h-6 text-brand-gold-500" />,
      title: "Cumplimiento del Código de Texas (IRC)",
      description: "Nuestros proyectos cumplen estrictamente con el Código de Construcción de Texas (International Residential Code)."
    },
    {
      icon: <Shield className="w-6 h-6 text-brand-gold-500" />,
      title: "Garantía Estructural de 10 Años",
      description: "Respaldo y cobertura total por 10 años en la estructura principal de acero estructural de alta resistencia."
    },
    {
      icon: <Calendar className="w-6 h-6 text-brand-gold-500" />,
      title: "Vida Útil Superior a 100 Años",
      description: "El acero de calibre estructural no sufre degradación biológica, garantizando durabilidad centenaria."
    }
  ];

  return (
    <section className="py-20 bg-brand-slate-950 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs font-bold text-brand-gold-500 uppercase tracking-widest">
            Estándares Técnicos
          </h2>
          <p className="text-3xl md:text-4xl font-extrabold tracking-tight text-white">
            Respaldo Institucional y Cumplimiento Normativo
          </p>
          <p className="text-sm text-brand-slate-400">
            Para garantizar la viabilidad jurídica y seguridad estructural del proyecto, operamos bajo los siguientes esquemas:
          </p>
          <div className="w-16 h-1 bg-brand-gold-500 mx-auto rounded-full" />
        </div>

        {/* Compliance Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {complianceItems.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl bg-brand-slate-900/60 border border-brand-slate-800 hover:border-brand-gold-500/30 transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="p-3 bg-brand-gold-500/10 rounded-xl w-fit">
                  {item.icon}
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-brand-slate-400 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Operational Scope */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-brand-slate-900 to-brand-slate-950 border border-brand-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-bold text-brand-steel-400 uppercase tracking-wider block">
              Operación Integral
            </span>
            <p className="text-lg font-bold text-white">
              Nos encargamos del ciclo completo del desarrollo inmobiliario
            </p>
            <p className="text-sm text-brand-slate-400">
              Nuestro equipo se encarga de todo: Adquisición de terrenos para el desarrollo de comunidades, departamentos, locales comerciales y bodegas.
            </p>
          </div>
          <a
            href="#contact"
            className="flex-shrink-0 inline-flex items-center justify-center px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 bg-brand-steel-500 hover:bg-brand-steel-400 text-white shadow-lg"
          >
            Conocer Más
          </a>
        </div>

      </div>
    </section>
  );
}
