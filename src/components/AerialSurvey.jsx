import { Ruler, Box, Map, Leaf } from "lucide-react";
import dronImg from "../assets/dron-img.png";

const FEATURES = [
  {
    title: "Movimiento de Suelos",
    description: "Cálculo exacto de volúmenes en acopios, canteras y locaciones.",
    Icon: Ruler,
  },
  {
    title: "Modelado 3D",
    description: 'Creación de "gemelos digitales" de instalaciones y plantas.',
    Icon: Box,
  },
  {
    title: "Mapas de Alta Resolución",
    description: "Ortomosaicos detallados para diseño de ductos y accesos.",
    Icon: Map,
  },
  {
    title: "Control Ambiental",
    description: "Detección de malezas en ductos y monitoreo de derrames.",
    Icon: Leaf,
  },
];

const ADVANTAGES = [
  {
    number: "01",
    title: "Más Rápido",
    description: "Horas de vuelo en lugar de días de caminata.",
  },
  {
    number: "02",
    title: "Más Seguro",
    description: "Menos personal expuesto en zonas de riesgo.",
  },
  {
    number: "03",
    title: "Más Digital",
    description: "Archivos listos para AutoCAD, Civil 3D y GIS.",
  },
];

function AerialSurvey() {
  return (
    <section id="relevamiento-aereo" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
        <div className="text-center">
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-blue-600">
            Tecnología Aérea
          </span>
          <h2 className="mt-2 text-2xl font-bold text-navy-900 sm:text-3xl md:text-4xl">
            RELEVAMIENTO AÉREO Y FOTOGRAMETRÍA
          </h2>
          <p className="mt-3 text-sm text-gray-600 sm:text-base">
            Precisión con drones para optimizar tiempos y seguridad.
          </p>
          <div className="mx-auto mt-3 h-1 w-12 rounded bg-brand-green" />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ title, description, Icon }) => (
            <article
              key={title}
              className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
                <Icon className="h-5 w-5" strokeWidth={2} />
              </div>
              <h3 className="mt-6 text-base font-bold text-navy-900">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                {description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 overflow-hidden rounded-xl shadow-md sm:mt-14">
          <img
            src={dronImg}
            alt="Drone realizando relevamiento aéreo con modelado 3D del terreno"
            className="aspect-video w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="mt-16 text-center sm:mt-20">
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-blue-600">
            Ventajas
          </span>
          <h3 className="mt-2 text-2xl font-bold text-navy-900 sm:text-3xl md:text-4xl">
            ¿POR QUÉ ELEGIR J&L?
          </h3>
          <div className="mx-auto mt-3 h-1 w-12 rounded bg-brand-green" />
        </div>

        <div className="mt-10 sm:mt-12">
          <div className="flex flex-col items-stretch gap-10 md:flex-row md:items-start md:gap-0">
            {ADVANTAGES.map(({ number, title, description }, idx) => (
              <div key={number} className="contents md:flex md:flex-1 md:items-start">
                <div className="flex flex-1 flex-col items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-brand-green text-white shadow-md">
                    <span className="text-sm font-bold">{number}</span>
                  </div>
                  <h4 className="mt-5 text-base font-bold text-navy-900">
                    {title}
                  </h4>
                  <p className="mt-2 max-w-xs text-sm text-gray-600">
                    {description}
                  </p>
                </div>
                {idx < ADVANTAGES.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="hidden h-0.5 w-16 shrink-0 bg-brand-green md:mt-6.5 md:block lg:w-24"
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 rounded-xl border border-gray-200 bg-gray-50 px-6 py-6 sm:mt-14 sm:px-8 sm:py-7">
          <div className="flex items-center justify-center gap-4 sm:gap-5">
            <svg
              className="h-6 w-6 shrink-0 text-brand-green sm:h-7 sm:w-7"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M7.17 6C4.32 6 2 8.32 2 11.17V18h6.83v-6.83H5.17C5.17 9.42 6.42 8.17 8 8.17V6h-.83zm10 0c-2.85 0-5.17 2.32-5.17 5.17V18h6.83v-6.83h-3.66c0-1.75 1.25-3 2.83-3V6h-.83z" />
            </svg>
            <p className="text-base font-medium italic text-navy-900 sm:text-lg">
              Llegamos donde el relevamiento terrestre se detiene.
            </p>
            <svg
              className="h-6 w-6 shrink-0 text-brand-green sm:h-7 sm:w-7"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M16.83 18C19.68 18 22 15.68 22 12.83V6h-6.83v6.83h3.66c0 1.75-1.25 3-2.83 3V18h.83zm-10 0c2.85 0 5.17-2.32 5.17-5.17V6H5.17v6.83h3.66c0 1.75-1.25 3-2.83 3V18h.83z" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AerialSurvey;
