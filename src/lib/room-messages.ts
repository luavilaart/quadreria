import { z } from "zod";

export const ROOM_MESSAGE_MAX_PER_HOUR = 5;
export const ROOM_MESSAGE_STUDIO_COLUMNS = "id, artist_id, sender_name, sender_email, body, piece_id, created_at, read_at";
export const roomMessageIpCutoff = (nowMs = Date.now()) => new Date(nowMs - 30 * 24 * 60 * 60 * 1000).toISOString();

export const roomMessageInputSchema = z.object({
  artistId: z.string().uuid(),
  senderName: z.string().trim().min(1).max(80),
  senderEmail: z.string().trim().toLowerCase().max(254).email(),
  body: z.string().trim().min(10).max(2000),
  pieceId: z.string().trim().min(1).max(128).nullable().optional(),
  website: z.string().max(4096).default(""),
});

export const roomMessageSubmissionSchema = z.object({
  artistId: z.string().max(128),
  senderName: z.string().max(4096),
  senderEmail: z.string().max(4096),
  body: z.string().max(8192),
  pieceId: z.string().max(128).nullable().optional(),
  website: z.string().max(4096).default(""),
});

export type RoomMessageSubmission = z.infer<typeof roomMessageSubmissionSchema>;
export type RoomMessageError = "invalid" | "rateLimited" | "unavailable";
export type RoomMessageResult = { ok: true } | { ok: false; error: RoomMessageError };

export type ValidatedRoomMessage = {
  artistId: string;
  senderName: string;
  senderEmail: string;
  body: string;
  pieceId: string | null;
};

export type RoomMessageDeps = {
  artistExists: (artistId: string) => Promise<boolean>;
  pieceBelongsToArtist: (pieceId: string, artistId: string) => Promise<boolean>;
  countRecentByEmail: (email: string, sinceIso: string) => Promise<number>;
  countRecentByIp: (ip: string, sinceIso: string) => Promise<number>;
  insertMessage: (msg: ValidatedRoomMessage & { senderIp: string | null }) => Promise<{ error: unknown | null }>;
  notifyArtist?: (msg: ValidatedRoomMessage) => Promise<void>;
};

export function extractClientIp(headers: Headers): string | null {
  const cf = headers.get("cf-connecting-ip")?.trim();
  if (cf) return cf.slice(0, 64);
  const fwd = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (fwd) return fwd.slice(0, 64);
  const real = headers.get("x-real-ip")?.trim();
  if (real) return real.slice(0, 64);
  return null;
}

export async function processRoomMessage(
  input: RoomMessageSubmission,
  senderIp: string | null,
  deps: RoomMessageDeps,
  nowMs = Date.now(),
): Promise<RoomMessageResult> {
  if (input.website.trim().length > 0) return { ok: true };

  const parsed = roomMessageInputSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "invalid" };

  const msg: ValidatedRoomMessage = {
    artistId: parsed.data.artistId,
    senderName: parsed.data.senderName,
    senderEmail: parsed.data.senderEmail,
    body: parsed.data.body,
    pieceId: parsed.data.pieceId ?? null,
  };

  try {
    const exists = await deps.artistExists(msg.artistId);
    if (!exists) return { ok: false, error: "unavailable" };

    if (msg.pieceId) {
      const validPiece = await deps.pieceBelongsToArtist(msg.pieceId, msg.artistId);
      if (!validPiece) return { ok: false, error: "invalid" };
    }

    const sinceIso = new Date(nowMs - 60 * 60 * 1000).toISOString();
    const emailCount = await deps.countRecentByEmail(msg.senderEmail, sinceIso);
    if (emailCount >= ROOM_MESSAGE_MAX_PER_HOUR) return { ok: false, error: "rateLimited" };

    if (senderIp) {
      const ipCount = await deps.countRecentByIp(senderIp, sinceIso);
      if (ipCount >= ROOM_MESSAGE_MAX_PER_HOUR) return { ok: false, error: "rateLimited" };
    }

    const { error } = await deps.insertMessage({ ...msg, senderIp });
    if (error) return { ok: false, error: "unavailable" };

    if (deps.notifyArtist) {
      try {
        await deps.notifyArtist(msg);
      } catch (err) {
        console.error("Artist message email notification failed:", err);
      }
    }
    return { ok: true };
  } catch {
    return { ok: false, error: "unavailable" };
  }
}