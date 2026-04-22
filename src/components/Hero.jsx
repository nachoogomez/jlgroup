import { MessageCircle } from "lucide-react";
import bgImg from "../assets/bgImg.jpg";
import logo from "../assets/logo.png";
import { WHATSAPP_URL } from "../lib/contact";

function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-navy-800 text-white"
    >
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: `url(${bgImg})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-800/80 to-navy-800/40" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-navy-900 to-transparent" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 md:grid-cols-2 md:py-28 lg:py-32">
        <div>
          <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-brand-green">
            <span className="h-px w-6 sm:w-8 bg-brand-green" />
            Ingeniería Industrial
          </span>

          <h1 className="mt-5 sm:mt-6 font-bold uppercase leading-[1] sm:leading-[0.95] tracking-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
            Construyendo el<br />
            <span className="text-brand-green">Futuro</span>
          </h1>

          <p className="mt-5 sm:mt-6 max-w-lg text-sm sm:text-base text-white/70">
            Soluciones integrales de ingeniería, mantenimiento industrial y
            construcción con los más altos estándares de calidad y seguridad.
          </p>

          <div className="mt-7 sm:mt-8 flex flex-wrap gap-3">
            <a
              href="#contacto"
              className="inline-flex items-center rounded-md border border-white/30 bg-white/5 px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-semibold text-white backdrop-blur hover:bg-white/10 transition-colors"
            >
              Solicitar Presupuesto
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
              className="inline-flex items-center gap-2 rounded-md bg-[#25D366] px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-semibold text-white hover:bg-[#1fb955] transition-colors"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
              WhatsApp
            </a>
          </div>
        </div>

        <div className="relative flex justify-center md:justify-end order-first md:order-none">
          <img
            src={logo}
            alt="J&L Group"
            className="h-40 w-auto sm:h-48 md:h-64 lg:h-80 opacity-90"
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;
