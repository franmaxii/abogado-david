// Reemplazar por el número real en formato internacional sin signos (ej. "593993678130") antes de publicar.
export const WHATSAPP_NUMBER = "";
export const WHATSAPP_MESSAGE =
  "Hola, necesito asesoría legal urgente. ¿Podría ayudarme?";

export function whatsappLink(): string {
  const base = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
}

export const CONTACT_EMAIL = "pinzondavid297@gmail.com";
