import { ArrowRight } from "lucide-react";
import serviciosImg from "../assets/servicios-img.jpeg";
import serviciosImg2 from "../assets/servicios-img2.jpeg";

const SERVICES = [
  {
    number: "01",
    title: "SANEAMIENTO MANUAL Y REMEDIACIÓN",
    description:
      "Limpieza y remediación de espacios industriales con técnicas especializadas y personal capacitado.",
  },
  {
    number: "02",
    title: "METALÚRGICA",
    description:
      "Fabricación, soldadura y montaje de estructuras metálicas de alta complejidad.",
  },
  {
    number: "03",
    title: "CONSTRUCCIÓN",
    description:
      "Obras civiles e industriales con gestión integral de proyectos desde el diseño hasta la entrega final.",
  },
  {
    number: "04",
    title: "CARTELERÍA Y SEÑALIZACIÓN",
    description:
      "Diseño e instalación de señalética industrial conforme a normativas vigentes de seguridad.",
  },
  {
    number: "05",
    title: "HIDROLAVADO",
    description:
      "Servicios de limpieza industrial con equipos de alta presión para superficies y maquinaria pesada.",
  },
];

function Services() {
  return (
    <section id="servicios" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-navy-900">
            Servicios
          </span>
          <h2 className="mt-2 text-2xl font-bold text-navy-900 sm:text-3xl md:text-4xl">
            NUESTROS SERVICIOS
          </h2>
          <div className="mx-auto mt-3 h-1 w-12 rounded bg-brand-green" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 md:grid-cols-2 md:gap-10">
          <div className="space-y-4 sm:space-y-6">
            <div className="overflow-hidden rounded-lg">
              <img
                src={serviciosImg}
                alt="Operarios en obra industrial"
                className="h-56 w-full object-cover sm:h-64 md:h-72"
                loading="lazy"
              />
            </div>
            <div className="overflow-hidden rounded-lg">
              <img
                src={serviciosImg2}
                alt="Instalaciones industriales"
                className="h-56 w-full object-cover sm:h-64 md:h-72"
                loading="lazy"
              />
            </div>
          </div>

          <ul className="divide-y divide-gray-200">
            {SERVICES.map((service) => (
              <li
                key={service.number}
                className="flex items-center justify-between gap-4 py-5 sm:gap-6 sm:py-6 group"
              >
                <div className="flex items-start gap-4 sm:gap-5">
                  <span className="text-xl font-bold text-brand-green sm:text-2xl">
                    {service.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-navy-900">
                      {service.title}
                    </h3>
                    <p className="mt-1 text-sm text-gray-600">
                      {service.description}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="h-5 w-5 shrink-0 text-brand-green transition-transform group-hover:translate-x-1"
                  strokeWidth={2}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Services;
