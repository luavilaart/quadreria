import { useLang, type Lang } from "./index";

export const messagesCopy = {
  en: {
    aboutPiece: (title: string) => `About: ${title}`,
    clearPiece: "Clear",
    sending: "Sending...",
    sent: (firstName: string) => `Sent. ${firstName} will reply to your email.`,
    sampleNote: "This is a sample room, messages aren't delivered.",
    errorInvalid: "Check your name, email, and message (at least 10 characters).",
    errorRateLimited: "You've sent several messages recently. Please wait an hour and try again.",
    errorUnavailable: "Could not send your message right now. Please try again later.",
    website: "Website",
    askAboutPiece: "Ask about this piece",
    checkoutSoon: "Online checkout is coming soon.",
    studioTab: "Messages",
    studioTitle: "Messages",
    studioSubtitle: "Messages sent through your room appear here. Reply directly to the sender's email.",
    studioEmpty: "No messages yet. When someone writes from your room, it will appear here.",
    unread: "Unread",
    markRead: "Mark as read",
    markingRead: "Saving...",
    aboutLabel: "About",
    replyTo: "Reply by email",
  },
  es: {
    aboutPiece: (title: string) => `Sobre: ${title}`,
    clearPiece: "Quitar",
    sending: "Enviando...",
    sent: (firstName: string) => `Enviado. ${firstName} te va a responder a tu correo.`,
    sampleNote: "Esta es una sala de ejemplo, los mensajes no se envían.",
    errorInvalid: "Revisá tu nombre, correo y mensaje (al menos 10 caracteres).",
    errorRateLimited: "Enviaste varios mensajes hace poco. Esperá una hora e intentá de nuevo.",
    errorUnavailable: "No pudimos enviar tu mensaje ahora. Intentá más tarde.",
    website: "Sitio web",
    askAboutPiece: "Preguntar por esta pieza",
    checkoutSoon: "El pago en línea llega pronto.",
    studioTab: "Mensajes",
    studioTitle: "Mensajes",
    studioSubtitle: "Los mensajes que te envían desde tu sala aparecen aquí. Respondé directo al correo de quien escribe.",
    studioEmpty: "Todavía no tenés mensajes. Cuando alguien te escriba desde tu sala, va a aparecer aquí.",
    unread: "Sin leer",
    markRead: "Marcar como leído",
    markingRead: "Guardando...",
    aboutLabel: "Sobre",
    replyTo: "Responder por correo",
  },
} as const satisfies Record<Lang, Record<string, unknown>>;

export function useMessagesCopy() {
  return messagesCopy[useLang()];
}