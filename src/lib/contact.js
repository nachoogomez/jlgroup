const WHATSAPP_MESSAGE =
  "Hola, quisiera consultar sobre los servicios de J&L Group.";

export const WHATSAPP_URL = `https://wa.me/${
  import.meta.env.VITE_PHONE
}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

export const EMAILJS_CONFIG = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};
