/**
 * Datos del negocio — único lugar para editar al reutilizar esta base con otro cliente.
 * script.js lee este objeto y completa automáticamente:
 *  - todo botón/link marcado con data-cta="whatsapp" / "instagram" / "maps"
 *  - todo texto marcado con data-field="address" / "hours" / "phone" / "instagram-handle"
 * así ningún dato de contacto queda escrito a mano en más de un lugar del HTML.
 *
 * Productos, categorías e imágenes se editan directamente en el HTML (mejor para
 * SEO y para poder tocar un texto puntual sin tocar código JS); acá se centralizan
 * solo los datos de contacto/ubicación que se repiten en varios puntos de la página.
 *
 * Nota: el JSON-LD (structured data) en el <head> del HTML repite estos mismos
 * datos porque los buscadores lo necesitan presente en el HTML inicial — si se
 * edita este archivo, actualizar también ese bloque a mano.
 */
window.BUSINESS = {
  name: "Alma Café",
  address: "Av. Rivadavia 4521, Caballito, CABA",
  hours: [
    { days: "Lunes a viernes", time: "7:30 – 20:00" },
    { days: "Sáb, dom y feriados", time: "8:30 – 20:00" },
  ],
  phoneDisplay: "+54 9 249 446-4825",

  // Solo dígitos, con código de país (formato wa.me).
  whatsappNumber: "5492494464825",

  instagramHandle: "@alma.cafe.ar",
  instagramUrl: "https://instagram.com/alma.cafe.ar",

  // Reemplazar por el link real de Google Maps del local ("Compartir" → "Copiar enlace").
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Av.+Rivadavia+4521%2C+Caballito%2C+CABA",
};

window.BUSINESS.whatsappMessage =
  "Hola, vi la web de " + window.BUSINESS.name + " y quería hacer una consulta.";

window.BUSINESS.whatsappUrl =
  "https://wa.me/" +
  window.BUSINESS.whatsappNumber +
  "?text=" +
  encodeURIComponent(window.BUSINESS.whatsappMessage);

window.BUSINESS.hoursHtml = window.BUSINESS.hours
  .map((row) => row.days + ": " + row.time)
  .join("<br>");
