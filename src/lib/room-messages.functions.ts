import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import {
  extractClientIp,
  processRoomMessage,
  roomMessageSubmissionSchema,
  roomMessageIpCutoff,
  type ValidatedRoomMessage,
} from "./room-messages";

async function sendBrevoNotification(
  artistEmail: string,
  artistName: string,
  msg: ValidatedRoomMessage,
  pieceTitle: string | null,
) {
  const apiKey = process.env["BREVO_API_KEY"];
  if (!apiKey) return;

  const subject = pieceTitle
    ? `New message about "${pieceTitle}" from ${msg.senderName}`
    : `New message from ${msg.senderName} on quadreria`;

  const lines = [
    `Hi ${artistName || "there"},`,
    "",
    `${msg.senderName} (${msg.senderEmail}) sent you a message through your quadreria room.`,
    ...(pieceTitle ? [`Piece: ${pieceTitle}`] : []),
    "",
    msg.body,
    "",
    "Reply directly to this email to answer them, or view your messages in Studio.",
  ];

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": apiKey,
    },
    body: JSON.stringify({
      sender: { name: "quadreria", email: "info@quadreria.art" },
      to: [{ email: artistEmail, name: artistName || undefined }],
      replyTo: { email: msg.senderEmail, name: msg.senderName },
      subject,
      textContent: lines.join("\n"),
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    console.error(`Brevo notification failed [${res.status}]: ${text}`);
  }
}

export const sendRoomMessage = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => roomMessageSubmissionSchema.parse(input))
  .handler(async ({ data }) => {
    const req = getRequest();
    const senderIp = extractClientIp(req.headers);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    let senderUserId: string | null = null;
    const authHeader = req.headers.get("authorization");
    if (authHeader?.startsWith("Bearer ")) {
      const token = authHeader.slice(7).trim();
      if (token) {
        const { data: userRes } = await supabaseAdmin.auth.getUser(token);
        senderUserId = userRes.user?.id ?? null;
      }
    }

    let pieceTitle: string | null = null;
    let artistName = "";

    return processRoomMessage(data, senderIp, {
      artistExists: async (artistId) => {
        const { data: room } = await supabaseAdmin
          .from("rooms")
          .select("id, published, profiles!inner(display_name, sample)")
          .eq("id", artistId)
          .maybeSingle();
        if (!room || !room.published) return false;
        const prof = room.profiles as unknown as { display_name: string; sample: boolean } | null;
        if (!prof || prof.sample) return false;
        artistName = prof.display_name ?? "";
        return true;
      },
      pieceBelongsToArtist: async (pieceId, artistId) => {
        const { data: piece } = await supabaseAdmin
          .from("pieces")
          .select("id, title")
          .eq("id", pieceId)
          .eq("artist", artistId)
          .maybeSingle();
        if (!piece) return false;
        pieceTitle = piece.title;
        return true;
      },
      countRecentByEmail: async (email, sinceIso) => {
        const { count } = await supabaseAdmin
          .from("room_messages")
          .select("id", { count: "exact", head: true })
          .ilike("sender_email", email)
          .gte("created_at", sinceIso);
        return count ?? 0;
      },
      countRecentByIp: async (ip, sinceIso) => {
        const { count } = await supabaseAdmin
          .from("room_messages")
          .select("id", { count: "exact", head: true })
          .eq("sender_ip", ip)
          .gte("created_at", sinceIso);
        return count ?? 0;
      },
      insertMessage: async (msg) => {
        const { error: cleanupError } = await supabaseAdmin
          .from("room_messages")
          .update({ sender_ip: null })
          .not("sender_ip", "is", null)
          .lt("created_at", roomMessageIpCutoff());
        if (cleanupError) return { error: cleanupError };
        const { error } = await supabaseAdmin.from("room_messages").insert({
          artist_id: msg.artistId,
          sender_name: msg.senderName,
          sender_email: msg.senderEmail,
          body: msg.body,
          piece_id: msg.pieceId,
          sender_user_id: senderUserId,
          sender_ip: msg.senderIp,
        });
        return { error };
      },
      notifyArtist: async (msg) => {
        if (!process.env["BREVO_API_KEY"]) return;
        const { data: authUser } = await supabaseAdmin.auth.admin.getUserById(msg.artistId);
        const email = authUser.user?.email;
        if (!email) return;
        await sendBrevoNotification(email, artistName, msg, pieceTitle);
      },
    });
  });