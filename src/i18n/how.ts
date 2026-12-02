import { useTaxonomy } from "@/components/q/TaxonomyProvider";

/**
 * Copy for the How it works page. One object per language; Spanish uses vos.
 * A step with `soon` set describes something not built yet and shows a "Coming soon" tag.
 * Plan presentation uses the existing public page percentages.
 */
type Faq = [question: string, answer: string][];
export type HowStep = { title: string; body: string; soon?: string };

const en = {
  metaTitle: "How it works",
  metaDescription:
    "How quadreria works for artists and collectors: open a room, hang your work, sell, take commissions and host events.",
  kicker: "How it works",
  title: "A room for every artist, a few taps for every collector.",
  intro:
    "Here is what happens on each side, step by step. Some parts are still being built, and we mark those as coming soon.",
  jump: { artists: "I make art", collectors: "I'm looking for art" },
  soon: "Coming soon",
  artists: {
    kicker: "For artists",
    title: "Open your room and start selling",
    buildNote: "Some of these are still being built: commission requests, WhatsApp sharing, checkout and payouts.",
    steps: [
      {
        title: "Open your room, free",
        body: "Answer a short quiz from your phone: what you make, your wall color, a line about you and where else people can find you. Your room is ready in a few minutes.",
      },
      {
        title: "Hang your work, photo first",
        body: "Start with a photo straight from your camera roll, then add the title, size and price. Every price is public, so collectors know right away and never have to ask.",
      },
      {
        title: "Offer commissions and services",
        body: "List what you take on, like portraits, murals or logos, with a starting price and what's included. Collectors see it in your room and under Services.",
        soon: "Commission requests with size, deadline and budget filled in up front are coming soon.",
      },
      {
        title: "Host classes, openings and markets",
        body: "Create an event with a date, place and number of spots. Collectors reserve tickets, and you check them in at the door from your Studio.",
      },
      {
        title: "Share your room",
        body: "Your room has its own link. Put it in your bio and send it to the people who already follow your work.",
        soon: "One-tap sharing to WhatsApp for rooms and pieces is coming soon.",
      },
      {
        title: "Get paid when the piece arrives",
        body: "The collector pays through quadreria. We hold the payment and send it to you once the piece is delivered, so both sides are covered.",
        soon: "Checkout and payouts are coming soon. Until then, rooms work as your portfolio and shop window.",
      },
    ] as HowStep[],
    cta: "Open your room",
  },
  collectors: {
    kicker: "For collectors",
    title: "Find art you love and buy it safely",
    buildNote: "Some of these are still being built: checkout, commission requests and collecting purchased pieces at events.",
    steps: [
      {
        title: "Walk into the rooms",
        body: "Browse by medium, specialty or city in Discover, then step into an artist's room to see all their work, services and events in one place.",
      },
      {
        title: "Save with a heart",
        body: "Tap the heart on any piece to keep it. Follow the rooms you like to see what's new. Everything you save lives in your Studio.",
      },
      {
        title: "See the price up front",
        body: "Every piece shows its price, so you never have to message the artist to ask.",
      },
      {
        title: "Buy with quadreria Protection",
        body: "Your piece arrives as described, or you get your money back. Your payment is held until the piece is delivered.",
        soon: "Checkout is coming soon.",
      },
      {
        title: "Commission something new",
        body: "Hire the artist for something made just for you. Each service shows what's included and where the price starts.",
        soon: "Sending a request with your size, deadline and budget is coming soon.",
      },
      {
        title: "Meet the artist in person",
        body: "Get tickets to classes, openings and markets, and find the date, place and map in the event page.",
        soon: "Picking up a piece you bought at one of the artist's events is coming soon.",
      },
    ] as HowStep[],
    cta: "Join as a collector",
  },
  protection: {
    kicker: "quadreria Protection",
    title: "Arrives as described, or your money back.",
    points: [
      [
        "Payment held until delivery",
        "The artist is paid after the piece reaches you, not before.",
      ],
      [
        "3 days to open a claim",
        "If something is wrong, you have 3 days after delivery to tell us, and we sort it out with you and the artist.",
      ],
      ["Covers every purchase", "Originals and prints bought through quadreria are covered."],
    ] as [string, string][],
    soon: "Protection starts with checkout, which is coming soon.",
  },
  fees: {
    title: "What it costs",
    plans: [{ name: "Free", rate: "10%" }, { name: "Pro", rate: "8%" }],
    perSale: "per sale",
    processing: "Payment processing fees are added at checkout. You only pay when you sell.",
    body: [
      "Opening a room is free, and browsing and saving are free for collectors.",
      "Free plan: 10% per sale. Pro plan: 8% per sale. Payment processing fees are added at checkout. You only pay when you sell.",
    ],
  },
  faqTitle: "Questions about how it works",
  faq: [
    [
      "Does it cost anything to join?",
      "No. Opening a room as an artist and joining as a collector are both free.",
    ],
    [
      "Who ships the piece?",
      "The artist packs and ships it. You'll see the shipping cost before you pay.",
    ],
    [
      "What if my piece arrives damaged or isn't what I saw?",
      "quadreria Protection covers it: tell us within 3 days of delivery and you get your money back. Protection starts when checkout opens.",
    ],
    [
      "Can I buy right now?",
      "Not yet. Checkout is coming soon. For now you can save pieces, follow rooms and reserve event tickets.",
    ],
  ] as Faq,
  joinTitle: "Ready to come in?",
};

const es: typeof en = {
  metaTitle: "Cómo funciona",
  metaDescription:
    "Cómo funciona quadreria para artistas y coleccionistas: abrí tu sala, colgá tu obra, vendé, aceptá encargos y organizá eventos.",
  kicker: "Cómo funciona",
  title: "Una sala para cada artista, unos pocos toques para cada coleccionista.",
  intro:
    "Esto es lo que pasa de cada lado, paso a paso. Algunas partes todavía las estamos construyendo, y las marcamos como próximamente.",
  jump: { artists: "Hago arte", collectors: "Busco arte" },
  soon: "Próximamente",
  artists: {
    kicker: "Para artistas",
    title: "Abrí tu sala y empezá a vender",
    buildNote: "Todavía estamos construyendo algunas partes: solicitudes de encargo, compartir por WhatsApp, pago en línea y depósitos a artistas.",
    steps: [
      {
        title: "Abrí tu sala, gratis",
        body: "Respondé un cuestionario corto desde tu teléfono: qué hacés, el color de tu pared, una línea sobre vos y dónde más te pueden encontrar. Tu sala queda lista en pocos minutos.",
      },
      {
        title: "Colgá tu obra, primero la foto",
        body: "Empezá con una foto directo de tu galería y después agregá el título, la medida y el precio. Todos los precios son públicos, así los coleccionistas lo saben al instante y no tienen que preguntar.",
      },
      {
        title: "Ofrecé encargos y servicios",
        body: "Publicá lo que aceptás hacer, como retratos, murales o logos, con un precio inicial y lo que incluye. Los coleccionistas lo ven en tu sala y en Servicios.",
        soon: "Las solicitudes de encargo con medida, fecha de entrega y presupuesto desde el inicio llegan pronto.",
      },
      {
        title: "Organizá clases, inauguraciones y ferias",
        body: "Creá un evento con fecha, lugar y cantidad de cupos. Los coleccionistas reservan entradas y vos las registrás en la puerta desde tu Estudio.",
      },
      {
        title: "Compartí tu sala",
        body: "Tu sala tiene su propio enlace. Ponelo en tu perfil y mandalo a la gente que ya sigue tu trabajo.",
        soon: "Compartir salas y obras por WhatsApp con un toque llega pronto.",
      },
      {
        title: "Cobrá cuando la obra llega",
        body: "El coleccionista paga a través de quadreria. Guardamos el pago y te lo enviamos cuando la obra se entrega, así los dos lados quedan cubiertos.",
        soon: "El pago en línea y los depósitos a artistas llegan pronto. Mientras tanto, tu sala funciona como portafolio y vitrina.",
      },
    ],
    cta: "Abrí tu sala",
  },
  collectors: {
    kicker: "Para coleccionistas",
    title: "Encontrá arte que te encante y adquirilo con seguridad",
    buildNote: "Todavía estamos construyendo algunas partes: pago en línea, solicitudes de encargo y recoger obras adquiridas en eventos.",
    steps: [
      {
        title: "Entrá a las salas",
        body: "Buscá por medio, especialidad o ciudad en Descubrir y después entrá a la sala de un artista para ver toda su obra, servicios y eventos en un solo lugar.",
      },
      {
        title: "Guardá con un corazón",
        body: "Tocá el corazón en cualquier obra para guardarla. Seguí las salas que te gustan para ver lo nuevo. Todo lo que guardás vive en tu Estudio.",
      },
      {
        title: "Mirá el precio desde el inicio",
        body: "Cada obra muestra su precio, así nunca tenés que escribirle al artista para preguntar.",
      },
      {
        title: "Adquirí con la Protección quadreria",
        body: "Tu obra llega como se describe o te devolvemos tu dinero. Tu pago queda retenido hasta que la obra se entrega.",
        soon: "El pago en línea llega pronto.",
      },
      {
        title: "Encargá algo nuevo",
        body: "Contratá al artista para algo hecho solo para vos. Cada servicio muestra lo que incluye y desde dónde empieza el precio.",
        soon: "Enviar una solicitud con tu medida, fecha y presupuesto llega pronto.",
      },
      {
        title: "Conocé al artista en persona",
        body: "Conseguí entradas para clases, inauguraciones y ferias, y encontrá la fecha, el lugar y el mapa en la página del evento.",
        soon: "Recoger en un evento del artista una obra que adquiriste llega pronto.",
      },
    ],
    cta: "Unite como coleccionista",
  },
  protection: {
    kicker: "Protección quadreria",
    title: "Llega como se describe, o te devolvemos tu dinero.",
    points: [
      ["Pago retenido hasta la entrega", "El artista cobra cuando la obra llega a vos, no antes."],
      [
        "3 días para hacer un reclamo",
        "Si algo está mal, tenés 3 días después de la entrega para avisarnos, y lo resolvemos con vos y con el artista.",
      ],
      [
        "Cubre cada adquisición",
        "Las obras originales e impresiones adquiridas en quadreria están cubiertas.",
      ],
    ],
    soon: "La protección empieza con el pago en línea, que llega pronto.",
  },
  fees: {
    title: "Cuánto cuesta",
    plans: [{ name: "Gratis", rate: "10%" }, { name: "Pro", rate: "8%" }],
    perSale: "por venta",
    processing: "Las tarifas de procesamiento del pago se agregan al pagar. Solo pagás cuando vendés.",
    body: [
      "Abrir una sala es gratis, y explorar y guardar obras es gratis para los coleccionistas.",
      "Plan Gratis: 10% por venta. Plan Pro: 8% por venta. Las tarifas de procesamiento del pago se agregan al pagar. Solo pagás cuando vendés.",
    ],
  },
  faqTitle: "Preguntas sobre cómo funciona",
  faq: [
    [
      "¿Cuesta algo unirse?",
      "No. Abrir una sala como artista y unirte como coleccionista es gratis.",
    ],
    [
      "¿Quién envía la obra?",
      "El artista la empaca y la envía. Vas a ver el costo de envío antes de pagar.",
    ],
    [
      "¿Y si la obra llega dañada o no es lo que vi?",
      "La Protección quadreria lo cubre: avisanos dentro de los 3 días después de la entrega y te devolvemos tu dinero. La protección empieza cuando abra el pago en línea.",
    ],
    [
      "¿Puedo adquirir una obra ya?",
      "Todavía no. El pago en línea llega pronto. Por ahora podés guardar obras, seguir salas y reservar entradas para eventos.",
    ],
  ],
  joinTitle: "¿Te animás a entrar?",
};

export const howCopy = { en, es };
export type HowCopy = typeof en;
export const useHowCopy = (): HowCopy => howCopy[useTaxonomy().lang];
