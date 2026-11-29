import { useLang } from "./index";

/**
 * Copy for the first-piece flow (photo first, payout preview, quality checklist, share sheet)
 * and the piece page confidence block. One object per language; Spanish uses vos.
 */
const en = {
  start: {
    title: "Start with a photo",
    body: "One good photo of the piece. You'll add the price and size next. Artwork is never cropped.",
    camera: "Take a photo",
    gallery: "Choose from gallery",
    uploading: (n: number) => (n === 1 ? "Uploading 1 photo… you can keep typing" : `Uploading ${n} photos… you can keep typing`),
    detected: (shape: string) => `Shape from your photo: ${shape}`,
    shapes: { portrait: "portrait", landscape: "landscape", square: "square" },
  },
  payout: {
    line: (price: string, fee: string, receive: string) => `Price ${price} · fee ${fee} · you receive ${receive}`,
    note: (rate: number) => `quadreria keeps ${Math.round(rate * 100)}%. Card processing comes off when payments launch. Collectors pay no fee.`,
  },
  details: {
    title: "Condition", hint: "What a collector checks before buying.",
    condition: "Condition", conditions: { "": "Not said", new: "New", excellent: "Excellent", good: "Good, light wear", fair: "Fair, visible wear" },
    signed: "Signed where", signedHint: "For example front, bottom right. Leave empty if it's not signed.",
    framed: "Framed", readyToHang: "Ready to hang", certificate: "Certificate of authenticity included",
    yes: "Yes", no: "No", unsaid: "Not said",
  },
  checklist: {
    title: "Before you publish",
    items: {
      cover: "A cover photo, sharp and uncropped",
      twoImages: "At least 2 photos (a detail or the back helps)",
      title: "A title",
      price: "A price",
      size: "The size",
      shipping: "Where it ships from",
    },
    required: "Needed",
    missing: "Add what's marked Needed to publish. You can save a draft any time.",
  },
  share: {
    title: "Your piece is live",
    body: "Send it to the people who already love your work.",
    whatsapp: "Share on WhatsApp",
    more: "More ways to share",
    facebook: "Facebook",
    copy: "Copy link",
    copied: "Link copied",
    done: "Done",
    text: (title: string, artist: string) => `${title} by ${artist}, on quadreria`,
    shareLabel: "Share",
  },
  piece: {
    protection: "quadreria Protection: arrives as described, or your money back.",
    protectionMore: "Payment is held until the piece arrives. If something's wrong, the artist answers first, and quadreria steps in after 48 hours.",
    shipsFrom: (place: string) => `Ships from ${place}`,
    shippingZone: "Shipping to your area is shown before you pay.",
    digital: "Digital piece, nothing to ship.",
    seeOnWall: "See it on a wall",
    seeArt: "See the piece",
    sofa: "Sofa", person: "Person",
    wallNote: (w: string, h: string) => `Drawn to scale: ${w} × ${h} cm next to a 200 cm sofa or a 165 cm person.`,
    noSize: "The artist hasn't added a size yet.",
    year: "Year", condition: "Condition", signed: "Signed", framed: "Framed", readyToHang: "Ready to hang", certificate: "Certificate",
    signedNo: "Not signed", included: "Included", yes: "Yes", no: "No",
    buySoon: "Buying opens soon",
  },
};

type Copy = typeof en;

const es: Copy = {
  start: {
    title: "Empezá con una foto",
    body: "Una buena foto de la pieza. Después agregás el precio y el tamaño. La obra nunca se recorta.",
    camera: "Tomar una foto",
    gallery: "Elegir de la galería",
    uploading: (n: number) => (n === 1 ? "Subiendo 1 foto… podés seguir escribiendo" : `Subiendo ${n} fotos… podés seguir escribiendo`),
    detected: (shape: string) => `Forma según tu foto: ${shape}`,
    shapes: { portrait: "vertical", landscape: "horizontal", square: "cuadrada" },
  },
  payout: {
    line: (price: string, fee: string, receive: string) => `Precio ${price} · comisión ${fee} · recibís ${receive}`,
    note: (rate: number) => `quadreria se queda con el ${Math.round(rate * 100)}%. El cobro con tarjeta se descuenta cuando abran los pagos. Quien colecciona no paga comisión.`,
  },
  details: {
    title: "Estado", hint: "Lo que alguien revisa antes de comprar.",
    condition: "Estado", conditions: { "": "Sin indicar", new: "Nueva", excellent: "Excelente", good: "Buena, poco uso", fair: "Regular, con marcas" },
    signed: "Dónde está firmada", signedHint: "Por ejemplo al frente, abajo a la derecha. Dejalo vacío si no está firmada.",
    framed: "Enmarcada", readyToHang: "Lista para colgar", certificate: "Incluye certificado de autenticidad",
    yes: "Sí", no: "No", unsaid: "Sin indicar",
  },
  checklist: {
    title: "Antes de publicar",
    items: {
      cover: "Una foto de portada nítida y sin recortar",
      twoImages: "Al menos 2 fotos (un detalle o el reverso ayuda)",
      title: "Un título",
      price: "Un precio",
      size: "El tamaño",
      shipping: "Desde dónde se envía",
    },
    required: "Falta",
    missing: "Completá lo marcado con Falta para publicar. Podés guardar un borrador cuando quieras.",
  },
  share: {
    title: "Tu pieza ya está publicada",
    body: "Mandala a la gente que ya ama tu trabajo.",
    whatsapp: "Compartir por WhatsApp",
    more: "Otras formas de compartir",
    facebook: "Facebook",
    copy: "Copiar enlace",
    copied: "Enlace copiado",
    done: "Listo",
    text: (title: string, artist: string) => `${title} de ${artist}, en quadreria`,
    shareLabel: "Compartir",
  },
  piece: {
    protection: "Protección quadreria: llega como se describe o te devolvemos el dinero.",
    protectionMore: "El pago se retiene hasta que la pieza llega. Si algo sale mal, primero responde el artista y quadreria interviene a las 48 horas.",
    shipsFrom: (place: string) => `Se envía desde ${place}`,
    shippingZone: "El envío a tu zona se muestra antes de pagar.",
    digital: "Pieza digital, no hay nada que enviar.",
    seeOnWall: "Verla en una pared",
    seeArt: "Ver la pieza",
    sofa: "Sofá", person: "Persona",
    wallNote: (w: string, h: string) => `Dibujada a escala: ${w} × ${h} cm junto a un sofá de 200 cm o una persona de 165 cm.`,
    noSize: "El artista todavía no agregó el tamaño.",
    year: "Año", condition: "Estado", signed: "Firma", framed: "Enmarcada", readyToHang: "Lista para colgar", certificate: "Certificado",
    signedNo: "Sin firma", included: "Incluido", yes: "Sí", no: "No",
    buySoon: "La compra abre pronto",
  },
};

export const marketplaceCopy = { en, es };
export const useMarketplaceCopy = () => marketplaceCopy[useLang()];
