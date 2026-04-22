import { Lightbulb, ShieldCheck } from "lucide-react";
import aboutImg from "../assets/about-img.jpeg";

const FEATURES = [
  {
    title: "INNOVACIÓN",
    description:
      "Aplicamos tecnología de vanguardia y metodologías innovadoras en cada proyecto industrial.",
    Icon: Lightbulb,
  },
  {
    title: "SEGURIDAD",
    description:
      "Cumplimos con los más altos estándares de seguridad e higiene en todas nuestras operaciones.",
    Icon: ShieldCheck,
  },
];

function About() {
  return (
    <section id="nosotros" className="bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-14 sm:gap-12 sm:px-6 sm:py-16 md:grid-cols-5 md:py-20">
        <div className="overflow-hidden rounded-lg shadow-sm md:col-span-2">
          <img
            src={aboutImg}
            alt="Trabajador de J&L Group en obra industrial"
            className="h-64 w-full object-cover sm:h-80 md:h-full"
            loading="lazy"
          />
        </div>

        <div className="md:col-span-3">
          <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-emerald-600">
            <span className="h-px w-6 sm:w-8 bg-emerald-600" />
            Sobre J&amp;L Group
          </span>

          <h2 className="mt-4 text-2xl font-bold leading-tight text-navy-900 sm:text-3xl md:text-4xl">
            COMPROMISO CON LA<br />CALIDAD INDUSTRIAL
          </h2>

          <p className="mt-5 text-sm text-gray-600 sm:mt-6 sm:text-base">
            Somos un emprendimiento fundado bajo la premisa de simplificar la
            gestión de sus proyectos y asegurar la máxima calidad en cada etapa
            de la obra y el mantenimiento. En un mercado que exige
            especialización y eficiencia, hemos desarrollado un modelo que le
            ofrece soluciones integrales y de calidad.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {FEATURES.map(({ title, description, Icon }) => (
              <div
                key={title}
                className="rounded-lg border border-gray-200 p-5"
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-brand-green" strokeWidth={2} />
                  <h3 className="text-sm font-semibold text-navy-900">
                    {title}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-gray-600">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
