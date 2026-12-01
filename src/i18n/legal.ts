import type { Lang } from "./index";

export type LegalDocKey = "terms" | "privacy" | "refunds";

export type LegalBlock =
  | { type: "p"; text: string; lead?: string }
  | { type: "ul"; items: { lead?: string; text: string }[] }
  | { type: "lovableAnalytics" };

export type LegalSection = {
  heading: string;
  blocks: LegalBlock[];
};

export type LegalDoc = {
  title: string;
  metaTitle: string;
  metaDescription: string;
  updated: string;
  intro: string[];
  sections: LegalSection[];
};

export const legalPaths: Record<Lang, Record<LegalDocKey, "/terms" | "/privacy" | "/refunds" | "/es/terminos" | "/es/privacidad" | "/es/reembolsos">> = {
  en: { terms: "/terms", privacy: "/privacy", refunds: "/refunds" },
  es: { terms: "/es/terminos", privacy: "/es/privacidad", refunds: "/es/reembolsos" },
};

export const legalCopy: Record<Lang, Record<LegalDocKey, LegalDoc>> = {
  en: {
    terms: {
      title: "Terms of Service",
      metaTitle: "Terms of Service",
      metaDescription: "Terms of Service for using quadreria, an online gallery and marketplace registered in Honduras.",
      updated: "Last updated: December 1, 2026",
      intro: [
        "These terms are an agreement between you and quadreria, a company registered in Honduras (\"quadreria\", \"we\", \"us\"). They cover your use of quadreria.art and everything on it. By creating an account or using the site, you agree to them. If you don't agree, please don't use quadreria.",
      ],
      sections: [
        {
          heading: "1. What quadreria is",
          blocks: [
            { type: "p", text: "quadreria is an online gallery and marketplace. Artists open rooms where they show their work, sell pieces, offer services such as commissions, and host events. Collectors browse rooms, save and buy pieces, hire artists and reserve event tickets." },
            { type: "p", text: "quadreria is the platform, not the seller. When you buy a piece, book a service or reserve a ticket, your agreement for that piece, service or event is with the artist. We run the site, hold payments when checkout is available, and help when something goes wrong." },
            { type: "p", text: "Some parts of the site are still being built and are marked \"Coming soon\". Some rooms, pieces and events are sample content, marked \"Sample data\", and are not for sale." },
          ],
        },
        {
          heading: "2. Who can use quadreria",
          blocks: [
            { type: "p", text: "You must be at least 18 years old to create an account, buy, sell or reserve tickets. You can only open one account for yourself, and the information you give us must be true and current. You are responsible for what happens under your account, so keep your password private and tell us at info@quadreria.art if you think someone else has used it." },
          ],
        },
        {
          heading: "3. Artists",
          blocks: [
            { type: "p", text: "If you open a room, you confirm that:" },
            {
              type: "ul",
              items: [
                { text: "you made the work you list, or you have the right to sell it;" },
                { text: "your photos, titles, sizes, materials, prices and condition notes are accurate;" },
                { text: "you will pack and ship sold pieces within the time shown on the listing, and deliver services and events as described;" },
                { text: "you will follow the laws that apply to you, including tax rules for your sales." },
              ],
            },
            { type: "p", text: "You keep all rights to your work. You give quadreria a free, non-exclusive, worldwide licence to show, reproduce and share your photos, room content and name on the site, in our newsletter and on our social accounts, only to promote your room and quadreria. This licence ends when you remove the content or close your room, except for copies already shared." },
            { type: "p", text: "When checkout is available, quadreria will keep a commission on each sale. The current rates are on the How it works page. We will tell artists before any change takes effect." },
          ],
        },
        {
          heading: "4. Collectors",
          blocks: [
            { type: "p", text: "Prices are set by the artist and shown on each piece. When checkout opens, you will see the total, including shipping, before you pay. Your payment is held by quadreria until the piece is delivered, and then released to the artist. Refunds and claims follow our Refund Policy." },
            { type: "p", text: "Commissions and services are agreements between you and the artist. Agree on the details, deadline and price before work starts." },
          ],
        },
        {
          heading: "5. Events and tickets",
          blocks: [
            { type: "p", text: "Artists host and run their own events. The event page shows the date, place, price and what to bring. Ticket refunds follow the rules on each event page and in our Refund Policy." },
          ],
        },
        {
          heading: "6. Messages between members",
          blocks: [
            { type: "p", text: "You can contact artists through their room. Be respectful, and use messages only for the piece, service or event you are asking about. Don't use them for spam or advertising. We may review messages reported to us and remove ones that break these terms." },
          ],
        },
        {
          heading: "7. What you can't do on quadreria",
          blocks: [
            {
              type: "ul",
              items: [
                { text: "List work you don't own or that copies someone else's work." },
                { text: "Post illegal, hateful, violent, sexually explicit or misleading content." },
                { text: "Harass, threaten or defraud other members." },
                { text: "Take a sale started on quadreria off the platform to avoid our commission or protection." },
                { text: "Scrape the site, interfere with how it works, or try to reach data that isn't yours." },
              ],
            },
            { type: "p", text: "We may remove content or suspend accounts that break these rules. Where we can, we will tell you why and give you a chance to respond." },
          ],
        },
        {
          heading: "8. Certificates of authenticity",
          blocks: [
            { type: "p", text: "Artists can issue certificates of authenticity for their pieces through quadreria. The artist is responsible for what the certificate says. Our verification page confirms that a certificate was issued through quadreria. It does not appraise the work." },
          ],
        },
        {
          heading: "9. Content and intellectual property",
          blocks: [
            { type: "p", text: "The quadreria name, logo, design and site code belong to quadreria. Artists' work belongs to the artists. If you believe something on quadreria infringes your rights, write to info@quadreria.art with a link to the content and an explanation, and we will review it." },
          ],
        },
        {
          heading: "10. Liability",
          blocks: [
            { type: "p", text: "We work to keep quadreria running and accurate, but the site is provided as it is. We don't guarantee that it will always be available or error free. Artists are responsible for their listings, pieces, services and events. To the extent the law allows, quadreria is not liable for indirect losses, and our total liability to you for any claim is limited to the fees quadreria received from the transaction the claim is about. Nothing in these terms limits rights you have as a consumer under Honduran law." },
          ],
        },
        {
          heading: "11. Closing your account",
          blocks: [
            { type: "p", text: "You can close your account at any time by writing to info@quadreria.art. Orders, tickets or commissions already in progress must be completed or refunded first. We may close accounts that break these terms." },
          ],
        },
        {
          heading: "12. Changes to these terms",
          blocks: [
            { type: "p", text: "We may update these terms as quadreria grows. If a change is important, we will tell you by email or on the site before it takes effect. The date at the top shows the latest version." },
          ],
        },
        {
          heading: "13. Law and disputes",
          blocks: [
            { type: "p", text: "These terms are governed by the laws of Honduras. If we have a disagreement, write to us first at info@quadreria.art and we will try to solve it together. If we can't, the competent courts of Honduras will decide." },
          ],
        },
        {
          heading: "14. Contact",
          blocks: [
            { type: "p", text: "quadreria, Honduras. info@quadreria.art" },
          ],
        },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      metaTitle: "Privacy Policy",
      metaDescription: "How quadreria collects, uses and protects your personal information.",
      updated: "Last updated: December 1, 2026",
      intro: [
        "This policy explains what personal information quadreria collects, why, and what you can do about it. quadreria is operated by a company registered in Honduras. Questions go to info@quadreria.art.",
      ],
      sections: [
        {
          heading: "What we collect",
          blocks: [
            { type: "p", lead: "When you create an account:", text: "your name, email, password (stored encrypted by our sign-in provider) or your Google sign-in, whether you joined as an artist or collector, your city, and what you tell us in the join quiz." },
            { type: "p", lead: "If you open a room:", text: "your photo, bio, links, pieces, prices, services, events, FAQ and anything else you add. Your room is public." },
            { type: "p", lead: "When you use the site:", text: "the pieces you save, the rooms you follow, tickets you reserve, messages you send through rooms, and certificates you issue or verify." },
            { type: "p", lead: "Newsletter:", text: "your email and language, if you sign up." },
            { type: "p", lead: "Technical data:", text: "information your browser sends when you visit, such as IP address, device and browser type, which our hosting provider uses to run and protect the site. We also use IP addresses to protect room messages from spam. Artists cannot see them, and we clear message IP addresses older than 30 days when the next message is sent." },
            { type: "p", text: "We don't sell your personal information, and we don't use advertising cookies." },
          ],
        },
        {
          heading: "How we use it",
          blocks: [
            {
              type: "ul",
              items: [
                { text: "To run your account, your room and the marketplace." },
                { text: "To show your public room and listings to visitors." },
                { text: "To deliver messages, tickets and, once checkout opens, orders and payouts." },
                { text: "To send the newsletter, only if you signed up. Every email has an unsubscribe link." },
                { text: "To keep quadreria safe, prevent fraud and fix problems." },
                { text: "To meet legal obligations, such as tax and accounting records." },
              ],
            },
          ],
        },
        {
          heading: "Who we share it with",
          blocks: [
            { type: "p", text: "We share information only with the services that help us run quadreria, and only what they need:" },
            {
              type: "ul",
              items: [
                { lead: "Lovable and Lovable Cloud:", text: "hosting, database, file storage and sign-in." },
                { lead: "Google:", text: "\"Continue with Google\" sign-in, Google Fonts and the Google Maps embeds on event pages." },
                { lead: "Email provider:", text: "to send messages, notifications and the newsletter." },
                { lead: "Payment provider:", text: "to process payments and payouts, once checkout opens." },
                { lead: "Embedded players:", text: "if an artist adds YouTube, Vimeo, SoundCloud, Spotify or Bandcamp media to their room, those services may receive data from your browser when you play it." },
              ],
            },
            { type: "p", text: "When you buy from or message an artist, they receive what they need to answer you or deliver your order, such as your name, email and shipping address. We may also share information when the law requires it, or to protect members from fraud or harm." },
            { type: "p", text: "Some of these providers store data outside Honduras, including in the United States." },
          ],
        },
        {
          heading: "Cookies and local storage",
          blocks: [
            { type: "p", text: "We use your browser's storage to keep you signed in, remember your language and save a sign-up photo while you finish joining. We don't use advertising or cross-site tracking cookies." },
            { type: "p", text: "Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days." },
            { type: "lovableAnalytics" },
          ],
        },
        {
          heading: "How long we keep it",
          blocks: [
            { type: "p", text: "We keep your account information while your account is open. When you close it, we delete or anonymise your personal information within 90 days, except records we must keep by law, such as sales and tax records, or information we need to resolve an open dispute." },
          ],
        },
        {
          heading: "Your choices and rights",
          blocks: [
            { type: "p", text: "You can view and edit most of your information in your Studio. You can also ask us to send you a copy of your data, correct it, delete it, or stop using it for the newsletter. Write to info@quadreria.art and we will answer within 30 days." },
          ],
        },
        {
          heading: "Children",
          blocks: [
            { type: "p", text: "quadreria is for people 18 and older. We don't knowingly collect information from anyone younger. If you think a minor has created an account, tell us and we will delete it." },
          ],
        },
        {
          heading: "Security",
          blocks: [
            { type: "p", text: "We use encrypted connections, access controls and a hosting provider with industry security practices. No system is perfect, so please use a strong password." },
          ],
        },
        {
          heading: "Changes",
          blocks: [
            { type: "p", text: "If we change this policy in an important way, we will tell you by email or on the site. The date at the top shows the latest version." },
          ],
        },
      ],
    },
    refunds: {
      title: "Refund Policy",
      metaTitle: "Refund Policy",
      metaDescription: "How refunds and claims work for pieces, services and event tickets on quadreria.",
      updated: "Last updated: December 1, 2026",
      intro: [
        "Checkout on quadreria is coming soon. This policy explains how refunds will work for pieces once it opens, and how they already work for event tickets.",
      ],
      sections: [
        {
          heading: "Pieces: quadreria Protection",
          blocks: [
            { type: "p", text: "When you buy a piece through quadreria, your payment is held until the piece is delivered. The artist is paid after it reaches you." },
            { type: "p", lead: "You get your money back if:", text: "" },
            {
              type: "ul",
              items: [
                { text: "the piece never arrives;" },
                { text: "it arrives damaged;" },
                { text: "it is significantly different from the listing, for example a different size, material or condition than described." },
              ],
            },
            { type: "p", lead: "How to make a claim:", text: "write to info@quadreria.art within 3 days of delivery with your order details and clear photos of the piece and the packaging. We will review it with you and the artist, usually within 7 days. If the claim is approved, we may ask you to return the piece. Return shipping is covered by the artist when the piece was damaged or not as described." },
            { type: "p", lead: "What isn't covered:", text: "" },
            {
              type: "ul",
              items: [
                { text: "changing your mind about a piece that arrived as described;" },
                { text: "normal variations in handmade work, such as small differences in color between the photo and the real piece;" },
                { text: "purchases paid outside quadreria." },
              ],
            },
            { type: "p", text: "Refunds go back to the original payment method. How long they take to appear depends on your bank or payment provider." },
          ],
        },
        {
          heading: "Commissions and services",
          blocks: [
            { type: "p", text: "Custom work is agreed between you and the artist. Before work starts, agree on what is included, the deadline, any deposit and what happens if either of you cancels. If the artist doesn't deliver what was agreed and the service was paid through quadreria, write to us and we will help resolve it." },
          ],
        },
        {
          heading: "Event tickets",
          blocks: [
            {
              type: "ul",
              items: [
                { text: "Full refund up to 48 hours before the event." },
                { text: "After that, you can transfer your ticket to a friend." },
                { text: "If the artist cancels or moves the date, everyone gets a full refund." },
              ],
            },
          ],
        },
        {
          heading: "Contact",
          blocks: [
            { type: "p", text: "Questions or claims: info@quadreria.art" },
          ],
        },
      ],
    },
  },
  es: {
    terms: {
      title: "Términos de servicio",
      metaTitle: "Términos de servicio",
      metaDescription: "Términos de servicio para usar quadreria, una galería y mercado en línea registrado en Honduras.",
      updated: "Última actualización: 1 de diciembre de 2026",
      intro: [
        "Estos términos son un acuerdo entre vos y quadreria, una empresa registrada en Honduras (\"quadreria\", \"nosotros\"). Cubren tu uso de quadreria.art y todo lo que hay en el sitio. Al crear una cuenta o usar el sitio, los aceptás. Si no estás de acuerdo, por favor no usés quadreria.",
      ],
      sections: [
        {
          heading: "1. Qué es quadreria",
          blocks: [
            { type: "p", text: "quadreria es una galería y mercado en línea. Los artistas abren salas donde muestran su trabajo, venden piezas, ofrecen servicios como encargos y organizan eventos. Los coleccionistas recorren salas, guardan y compran piezas, contratan artistas y reservan entradas a eventos." },
            { type: "p", text: "quadreria es la plataforma, no quien vende. Cuando comprás una pieza, contratás un servicio o reservás una entrada, tu acuerdo por esa pieza, servicio o evento es con el artista. Nosotros operamos el sitio, resguardamos los pagos cuando el cobro esté disponible y ayudamos si algo sale mal." },
            { type: "p", text: "Algunas partes del sitio todavía están en construcción y dicen \"Próximamente\". Algunas salas, piezas y eventos son contenido de ejemplo, marcados como \"Datos de ejemplo\", y no están a la venta." },
          ],
        },
        {
          heading: "2. Quién puede usar quadreria",
          blocks: [
            { type: "p", text: "Tenés que tener al menos 18 años para crear una cuenta, comprar, vender o reservar entradas. Solo podés abrir una cuenta para vos, y la información que nos das debe ser verdadera y actual. Sos responsable de lo que pase bajo tu cuenta, así que mantené tu contraseña en privado y escribinos a info@quadreria.art si creés que alguien más la usó." },
          ],
        },
        {
          heading: "3. Artistas",
          blocks: [
            { type: "p", text: "Si abrís una sala, confirmás que:" },
            {
              type: "ul",
              items: [
                { text: "hiciste la obra que publicás, o tenés derecho a venderla;" },
                { text: "tus fotos, títulos, medidas, materiales, precios y notas de estado son precisos;" },
                { text: "vas a empacar y enviar las piezas vendidas dentro del plazo indicado en la publicación, y entregar los servicios y eventos tal como los describiste;" },
                { text: "vas a cumplir las leyes que te aplican, incluidas las obligaciones fiscales por tus ventas." },
              ],
            },
            { type: "p", text: "Conservás todos los derechos sobre tu obra. Le das a quadreria una licencia gratuita, no exclusiva y mundial para mostrar, reproducir y compartir tus fotos, el contenido de tu sala y tu nombre en el sitio, en nuestro boletín y en nuestras redes sociales, solo para promover tu sala y quadreria. Esta licencia termina cuando quitás el contenido o cerrás tu sala, salvo por las copias ya compartidas." },
            { type: "p", text: "Cuando el pago en línea esté disponible, quadreria cobrará una comisión por cada venta. Las tarifas actuales están en la página Cómo funciona. Avisaremos a los artistas antes de que cualquier cambio entre en vigor." },
          ],
        },
        {
          heading: "4. Coleccionistas",
          blocks: [
            { type: "p", text: "Los precios los fija cada artista y aparecen en cada pieza. Cuando abran los pagos en línea, vas a ver el total, incluido el envío, antes de pagar. Tu pago queda resguardado por quadreria hasta que la pieza se entregue, y luego se libera al artista. Los reembolsos y reclamos siguen nuestra Política de reembolsos." },
            { type: "p", text: "Los encargos y servicios son acuerdos entre vos y el artista. Acordá los detalles, la fecha de entrega y el precio antes de empezar el trabajo." },
          ],
        },
        {
          heading: "5. Eventos y entradas",
          blocks: [
            { type: "p", text: "Los artistas organizan y dirigen sus propios eventos. La página del evento muestra la fecha, el lugar, el precio y qué llevar. Los reembolsos de entradas siguen las reglas de cada página de evento y nuestra Política de reembolsos." },
          ],
        },
        {
          heading: "6. Mensajes entre miembros",
          blocks: [
            { type: "p", text: "Podés contactar artistas desde su sala. Sé respetuoso y usá los mensajes solo para la pieza, el servicio o el evento sobre el que preguntás. No los usés para spam ni publicidad. Podemos revisar mensajes que nos reporten y eliminar los que incumplan estos términos." },
          ],
        },
        {
          heading: "7. Qué no podés hacer en quadreria",
          blocks: [
            {
              type: "ul",
              items: [
                { text: "Publicar obra que no te pertenece o que copia el trabajo de otra persona." },
                { text: "Publicar contenido ilegal, de odio, violento, sexualmente explícito o engañoso." },
                { text: "Acosar, amenazar o estafar a otros miembros." },
                { text: "Llevar fuera de la plataforma una venta iniciada en quadreria para evitar nuestra comisión o protección." },
                { text: "Extraer datos del sitio de forma automatizada, interferir con su funcionamiento o intentar acceder a datos que no son tuyos." },
              ],
            },
            { type: "p", text: "Podemos eliminar contenido o suspender cuentas que incumplan estas reglas. Cuando sea posible, te diremos el motivo y te daremos la oportunidad de responder." },
          ],
        },
        {
          heading: "8. Certificados de autenticidad",
          blocks: [
            { type: "p", text: "Los artistas pueden emitir certificados de autenticidad para sus piezas a través de quadreria. El artista es responsable de lo que dice el certificado. Nuestra página de verificación confirma que un certificado fue emitido a través de quadreria. No tasa ni valúa la obra." },
          ],
        },
        {
          heading: "9. Contenido y propiedad intelectual",
          blocks: [
            { type: "p", text: "El nombre quadreria, el logotipo, el diseño y el código del sitio pertenecen a quadreria. La obra de los artistas pertenece a los artistas. Si creés que algo en quadreria infringe tus derechos, escribinos a info@quadreria.art con un enlace al contenido y una explicación, y lo revisaremos." },
          ],
        },
        {
          heading: "10. Responsabilidad",
          blocks: [
            { type: "p", text: "Trabajamos para mantener quadreria disponible y preciso, pero el sitio se ofrece tal como está. No garantizamos que siempre esté disponible o libre de errores. Los artistas son responsables de sus publicaciones, piezas, servicios y eventos. En la medida que la ley permita, quadreria no responde por pérdidas indirectas, y nuestra responsabilidad total frente a vos por cualquier reclamo se limita a las comisiones que quadreria recibió por la transacción en cuestión. Nada en estos términos limita los derechos que tenés como consumidor según las leyes de Honduras." },
          ],
        },
        {
          heading: "11. Cerrar tu cuenta",
          blocks: [
            { type: "p", text: "Podés cerrar tu cuenta en cualquier momento escribiendo a info@quadreria.art. Los pedidos, entradas o encargos en curso deben completarse o reembolsarse primero. Podemos cerrar cuentas que incumplan estos términos." },
          ],
        },
        {
          heading: "12. Cambios a estos términos",
          blocks: [
            { type: "p", text: "Podemos actualizar estos términos a medida que quadreria crece. Si un cambio es importante, te avisaremos por correo o en el sitio antes de que entre en vigor. La fecha al principio muestra la versión más reciente." },
          ],
        },
        {
          heading: "13. Ley y disputas",
          blocks: [
            { type: "p", text: "Estos términos se rigen por las leyes de Honduras. Si tenemos un desacuerdo, escribinos primero a info@quadreria.art e intentaremos resolverlo juntos. Si no podemos, decidirán los tribunales competentes de Honduras." },
          ],
        },
        {
          heading: "14. Contacto",
          blocks: [
            { type: "p", text: "quadreria, Honduras. info@quadreria.art" },
          ],
        },
      ],
    },
    privacy: {
      title: "Política de privacidad",
      metaTitle: "Política de privacidad",
      metaDescription: "Cómo quadreria recopila, usa y protege tu información personal.",
      updated: "Última actualización: 1 de diciembre de 2026",
      intro: [
        "Esta política explica qué información personal recopila quadreria, por qué y qué podés hacer al respecto. quadreria es operada por una empresa registrada en Honduras. Las consultas van a info@quadreria.art.",
      ],
      sections: [
        {
          heading: "Qué recopilamos",
          blocks: [
            { type: "p", lead: "Cuando creás una cuenta:", text: "tu nombre, correo electrónico, contraseña (guardada cifrada por nuestro proveedor de inicio de sesión) o tu acceso con Google, si entraste como artista o coleccionista, tu ciudad y lo que nos contás en el cuestionario de registro." },
            { type: "p", lead: "Si abrís una sala:", text: "tu foto, biografía, enlaces, piezas, precios, servicios, eventos, preguntas frecuentes y cualquier otra cosa que agregués. Tu sala es pública." },
            { type: "p", lead: "Cuando usás el sitio:", text: "las piezas que guardás, las salas que seguís, las entradas que reservás, los mensajes que enviás desde las salas y los certificados que emitís o verificás." },
            { type: "p", lead: "Boletín:", text: "tu correo y tu idioma, si te suscribís." },
            { type: "p", lead: "Datos técnicos:", text: "información que tu navegador envía cuando nos visitás, como dirección IP, tipo de dispositivo y navegador, que nuestro proveedor de alojamiento usa para operar y proteger el sitio. También usamos direcciones IP para proteger los mensajes de las salas del spam. Los artistas no pueden verlas y borramos las direcciones IP de mensajes de más de 30 días cuando se envía el siguiente mensaje." },
            { type: "p", text: "No vendemos tu información personal y no usamos cookies de publicidad." },
          ],
        },
        {
          heading: "Cómo la usamos",
          blocks: [
            {
              type: "ul",
              items: [
                { text: "Para operar tu cuenta, tu sala y el mercado." },
                { text: "Para mostrar tu sala pública y tus publicaciones a quienes visitan el sitio." },
                { text: "Para entregar mensajes, entradas y, cuando abran los pagos en línea, pedidos y pagos a artistas." },
                { text: "Para enviar el boletín, solo si te suscribiste. Cada correo tiene un enlace para cancelar la suscripción." },
                { text: "Para mantener quadreria seguro, prevenir fraude y corregir problemas." },
                { text: "Para cumplir obligaciones legales, como registros fiscales y contables." },
              ],
            },
          ],
        },
        {
          heading: "Con quién la compartimos",
          blocks: [
            { type: "p", text: "Compartimos información solo con los servicios que nos ayudan a operar quadreria, y únicamente lo que necesitan:" },
            {
              type: "ul",
              items: [
                { lead: "Lovable y Lovable Cloud:", text: "alojamiento, base de datos, almacenamiento de archivos e inicio de sesión." },
                { lead: "Google:", text: "inicio de sesión con \"Continuar con Google\", Google Fonts y los mapas de Google Maps incrustados en las páginas de eventos." },
                { lead: "Proveedor de correo:", text: "para enviar mensajes, notificaciones y el boletín." },
                { lead: "Proveedor de pagos:", text: "para procesar cobros y pagos a artistas cuando abran los pagos en línea." },
                { lead: "Reproductores incrustados:", text: "si un artista agrega contenido de YouTube, Vimeo, SoundCloud, Spotify o Bandcamp a su sala, esos servicios pueden recibir datos de tu navegador cuando lo reproducís." },
              ],
            },
            { type: "p", text: "Cuando comprás a un artista o le enviás un mensaje, recibe lo necesario para responderte o entregar tu pedido, como tu nombre, correo y dirección de envío. También podemos compartir información cuando la ley lo exige o para proteger a los miembros contra fraude o daño." },
            { type: "p", text: "Algunos de estos proveedores almacenan datos fuera de Honduras, incluso en Estados Unidos." },
          ],
        },
        {
          heading: "Cookies y almacenamiento local",
          blocks: [
            { type: "p", text: "Usamos el almacenamiento de tu navegador para mantener tu sesión abierta, recordar tu idioma y guardar temporalmente una foto de registro mientras terminás de unirte. No usamos cookies de publicidad ni de seguimiento entre sitios." },
            { type: "p", text: "Nuestro proveedor de alojamiento establece una cookie estrictamente necesaria. Asegura que cada página que cargás provenga de la misma versión del sitio. No guarda información sobre vos y vence en un plazo de 7 días." },
            { type: "lovableAnalytics" },
          ],
        },
        {
          heading: "Cuánto tiempo la conservamos",
          blocks: [
            { type: "p", text: "Conservamos la información de tu cuenta mientras esté abierta. Cuando la cerrás, eliminamos o anonimizamos tu información personal dentro de los 90 días, salvo los registros que debamos conservar por ley, como registros fiscales y de ventas, o la información necesaria para resolver una disputa abierta." },
          ],
        },
        {
          heading: "Tus opciones y derechos",
          blocks: [
            { type: "p", text: "Podés ver y editar la mayor parte de tu información en tu Estudio. También podés pedirnos una copia de tus datos, corregirlos, eliminarlos o dejar de usarlos para el boletín. Escribinos a info@quadreria.art y te responderemos en un plazo de 30 días." },
          ],
        },
        {
          heading: "Menores de edad",
          blocks: [
            { type: "p", text: "quadreria es para personas de 18 años en adelante. No recopilamos información de menores de manera intencional. Si creés que un menor creó una cuenta, avisanos y la eliminaremos." },
          ],
        },
        {
          heading: "Seguridad",
          blocks: [
            { type: "p", text: "Usamos conexiones cifradas, controles de acceso y un proveedor de alojamiento con prácticas de seguridad estándar en la industria. Ningún sistema es perfecto, así que por favor usá una contraseña segura." },
          ],
        },
        {
          heading: "Cambios",
          blocks: [
            { type: "p", text: "Si cambiamos esta política de forma importante, te avisaremos por correo o en el sitio. La fecha al principio muestra la versión más reciente." },
          ],
        },
      ],
    },
    refunds: {
      title: "Política de reembolsos",
      metaTitle: "Política de reembolsos",
      metaDescription: "Cómo funcionan los reembolsos y reclamos para piezas, servicios y entradas a eventos en quadreria.",
      updated: "Última actualización: 1 de diciembre de 2026",
      intro: [
        "Los pagos en línea en quadreria llegarán pronto. Esta política explica cómo funcionarán los reembolsos de piezas cuando abran, y cómo ya funcionan para las entradas a eventos.",
      ],
      sections: [
        {
          heading: "Piezas: Protección quadreria",
          blocks: [
            { type: "p", text: "Cuando comprás una pieza a través de quadreria, tu pago se resguarda hasta que la pieza se entrega. El artista recibe el pago cuando llega a tus manos." },
            { type: "p", lead: "Te devolvemos tu dinero si:", text: "" },
            {
              type: "ul",
              items: [
                { text: "la pieza nunca llega;" },
                { text: "llega dañada;" },
                { text: "es significativamente diferente a la publicación, por ejemplo en tamaño, material o estado respecto a lo descrito." },
              ],
            },
            { type: "p", lead: "Cómo hacer un reclamo:", text: "escribinos a info@quadreria.art dentro de los 3 días posteriores a la entrega con los datos de tu pedido y fotos claras de la pieza y del empaque. Lo revisaremos con vos y con el artista, por lo general en un plazo de 7 días. Si se aprueba el reclamo, podemos pedirte que devolvás la pieza. El envío de devolución corre por cuenta del artista cuando la pieza llegó dañada o no coincidía con la descripción." },
            { type: "p", lead: "Qué no está cubierto:", text: "" },
            {
              type: "ul",
              items: [
                { text: "cambiar de opinión sobre una pieza que llegó tal como se describió;" },
                { text: "variaciones normales del trabajo hecho a mano, como pequeñas diferencias de color entre la foto y la pieza real;" },
                { text: "compras pagadas fuera de quadreria." },
              ],
            },
            { type: "p", text: "Los reembolsos vuelven al método de pago original. El tiempo que tardan en verse reflejados depende de tu banco o proveedor de pagos." },
          ],
        },
        {
          heading: "Encargos y servicios",
          blocks: [
            { type: "p", text: "El trabajo por encargo se acuerda entre vos y el artista. Antes de empezar, acordá qué incluye, la fecha de entrega, si hay anticipo y qué pasa si alguna de las partes cancela. Si el artista no entrega lo acordado y el servicio se pagó a través de quadreria, escribinos y ayudaremos a resolverlo." },
          ],
        },
        {
          heading: "Entradas a eventos",
          blocks: [
            {
              type: "ul",
              items: [
                { text: "Reembolso completo hasta 48 horas antes del evento." },
                { text: "Después de ese plazo, podés transferir tu entrada a un amigo." },
                { text: "Si el artista cancela o cambia la fecha, todas las personas reciben un reembolso completo." },
              ],
            },
          ],
        },
        {
          heading: "Contacto",
          blocks: [
            { type: "p", text: "Consultas o reclamos: info@quadreria.art" },
          ],
        },
      ],
    },
  },
};

export const legalInlineCopy: Record<Lang, {
  joinPrefix: string;
  termsLabel: string;
  and: string;
  privacyLabel: string;
  newsletterSuffix: string;
  analyticsBeforeLink: string;
  analyticsLinkText: string;
  analyticsAfterLink: string;
  analyticsStats: string;
}> = {
  en: {
    joinPrefix: "By joining you agree to the ",
    termsLabel: "Terms",
    and: " and ",
    privacyLabel: "Privacy Policy",
    newsletterSuffix: "Privacy Policy",
    analyticsBeforeLink: "We also use Lovable's visitor analytics, which uses no cookies, stores nothing on your device, doesn't keep IP addresses and doesn't identify visitors. It records pages visited, where visitors came from, country, browser, operating system and device type, how long visitors stay, how fast pages load, clicks, and errors. Detailed data is kept for 90 days and daily summaries for a year. Lovable collects this data for us. ",
    analyticsLinkText: "Lovable's privacy policy",
    analyticsAfterLink: " explains how it handles it.",
    analyticsStats: "We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal. We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.",
  },
  es: {
    joinPrefix: "Al unirte aceptás los ",
    termsLabel: "Términos",
    and: " y la ",
    privacyLabel: "Política de privacidad",
    newsletterSuffix: "Política de privacidad",
    analyticsBeforeLink: "También usamos la analítica de visitas de Lovable, que no usa cookies, no guarda nada en tu dispositivo, no conserva direcciones IP y no identifica a los visitantes. Registra las páginas visitadas, de dónde llegaron, el país, navegador, sistema operativo y tipo de dispositivo, el tiempo de permanencia, la velocidad de carga, clics y errores. Los datos detallados se guardan por 90 días y los resúmenes diarios por un año. Lovable recopila estos datos para nosotros. ",
    analyticsLinkText: "La política de privacidad de Lovable",
    analyticsAfterLink: " explica cómo los maneja.",
    analyticsStats: "Registramos clics y otras acciones de cada visitante, salvo que tu navegador envíe una señal de Global Privacy Control. Contamos estadísticas básicas de visita para cada visitante: páginas vistas, tiempo en la página, velocidad y errores. Esto no usa cookies ni te identifica.",
  },
};