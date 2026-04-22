import { Target, Rocket } from "lucide-react";

const PILLARS = [
  {
    tag: "Misión",
    title: "Nuestra Misión",
    description:
      "Proveer soluciones de infraestructura y mantenimiento de excelencia, superando expectativas mediante innovación técnica, cumplimiento de plazos y compromiso inquebrantable con la seguridad industrial y el medio ambiente.",
    Icon: Target,
  },
  {
    tag: "Objetivo",
    title: "Nuestro Objetivo",
    description:
      "Posicionarnos como el referente nacional en servicios industriales integrales, reafirmando nuestra confianza en procesos y fortaleciendo de la confianza de socios estratégicos a través de la transparencia y la solidez técnica.",
    Icon: Rocket,
  },
];

function Philosophy() {
  return (
    <section id="filosofia" className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
        <div className="text-center">
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-emerald-600">
            Filosofía Corporativa
          </span>
          <h2 className="mt-2 text-2xl font-bold text-navy-900 sm:text-3xl md:text-4xl">
            MISIÓN Y OBJETIVO
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 md:grid-cols-2">
          {PILLARS.map(({ tag, title, description, Icon }) => (
            <article
              key={tag}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm sm:p-8"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <Icon className="h-6 w-6" strokeWidth={2} />
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-emerald-600">
                {tag}
              </p>
              <h3 className="mt-1 text-xl font-bold text-navy-900 sm:text-2xl">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Philosophy;
