import { useState } from "react";
import { Send, MessageCircle } from "lucide-react";
import emailjs from "@emailjs/browser";
import { WHATSAPP_URL, EMAILJS_CONFIG } from "../lib/contact";

const OFFICES = [
  {
    label: "J&L Group",
    name: "Casa Central",
    address: "Calle Puyehue S/N 90 hectareas Rincon de Los Sauces, Neuquen",
  },
  {
    label: "Teléfono",
    name: "+54 (299) 3254641 / + 54(299) 4109614",
    address: "contacto@jlgroup.com",
  },
];

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

function Contact() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState("idle");

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.templateId,
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject || "Consulta desde el sitio",
          message: form.message,
        },
        { publicKey: EMAILJS_CONFIG.publicKey }
      );
      setStatus("sent");
      setForm(INITIAL_FORM);
    } catch (error) {
      console.error("EmailJS error:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="bg-navy-800 text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 md:py-20">
        <div>
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-widest text-brand-green">
            Contacto
          </span>
          <h2 className="mt-2 text-2xl font-bold sm:text-3xl md:text-4xl">
            HABLEMOS DE SU PRÓXIMO PROYECTO
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-white/70">
            Nuestro equipo está listo para hacer realidad su proyecto al mejor
            presupuesto. Contáctenos hoy.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-12 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <div className="relative h-56 overflow-hidden rounded-lg bg-navy-900 sm:h-64">
              <iframe
                title="Ubicación J&L Group"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2633.253840797128!2d-68.89664626948826!3d-37.39431906308367!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x967481738fc0346b%3A0xf8aad00b87e7b181!2sChacra%20%22MI%20LUGAR%22!5e1!3m2!1ses!2sar!4v1776861009777!5m2!1ses!2sar"
                className="h-full w-full border-0"
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {OFFICES.map((office) => (
                <div
                  key={office.label}
                  className="rounded-lg border border-white/10 bg-navy-900/60 p-4"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-brand-green">
                    {office.label}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    {office.name}
                  </p>
                  <p className="mt-1 text-xs text-white/60">{office.address}</p>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-xl bg-navy-900/60 p-6 ring-1 ring-white/10 sm:p-8"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-green">
              Envíenos su consulta
            </p>

            <div className="mt-6 space-y-4">
              <Field
                label="Nombre Completo"
                name="name"
                placeholder="Ingrese su nombre"
                value={form.name}
                onChange={handleChange}
                required
              />
              <Field
                label="Correo Electrónico"
                name="email"
                type="email"
                placeholder="correo@ejemplo.com"
                value={form.email}
                onChange={handleChange}
                required
              />
              <Field
                label="Asunto"
                name="subject"
                placeholder="Seleccione un asunto"
                value={form.subject}
                onChange={handleChange}
              />
              <Field
                label="Mensaje"
                name="message"
                placeholder="Describa su proyecto o consulta"
                value={form.message}
                onChange={handleChange}
                textarea
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition-colors disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="h-4 w-4" strokeWidth={2} />
              {status === "sending" ? "ENVIANDO..." : "ENVIAR SOLICITUD"}
            </button>

            {status === "sent" && (
              <p
                role="status"
                className="mt-3 rounded-md bg-emerald-500/10 px-4 py-2 text-xs text-emerald-300 ring-1 ring-emerald-500/30"
              >
                Mensaje enviado. Nos pondremos en contacto a la brevedad.
              </p>
            )}
            {status === "error" && (
              <p
                role="alert"
                className="mt-3 rounded-md bg-red-500/10 px-4 py-2 text-xs text-red-300 ring-1 ring-red-500/30"
              >
                No pudimos enviar el mensaje. Intente nuevamente o escribanos
                por WhatsApp.
              </p>
            )}

            <div className="mt-4 flex items-center gap-3 text-xs text-white/40">
              <span className="h-px flex-1 bg-white/10" />
              <span>o contáctenos por</span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Contactar por WhatsApp"
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-md bg-[#25D366] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1fb955] transition-colors"
            >
              <MessageCircle className="h-4 w-4" strokeWidth={2.5} />
              WHATSAPP
            </a>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({ label, name, type = "text", textarea = false, ...rest }) {
  const base =
    "w-full rounded-md border border-white/10 bg-navy-950/50 px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green/30";

  return (
    <label className="block">
      <span className="text-xs font-medium text-white/70">{label}</span>
      {textarea ? (
        <textarea name={name} rows={4} className={`mt-1 ${base}`} {...rest} />
      ) : (
        <input type={type} name={name} className={`mt-1 ${base}`} {...rest} />
      )}
    </label>
  );
}

export default Contact;
