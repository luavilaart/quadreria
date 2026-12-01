import { describe, expect, it, vi } from "vitest";
import {
  extractClientIp,
  processRoomMessage,
  ROOM_MESSAGE_MAX_PER_HOUR,
  ROOM_MESSAGE_STUDIO_COLUMNS,
  roomMessageIpCutoff,
  type RoomMessageDeps,
} from "@/lib/room-messages";

const artistId = "11111111-1111-4111-8111-111111111111";

function makeDeps(overrides: Partial<RoomMessageDeps> = {}): RoomMessageDeps {
  return {
    artistExists: vi.fn(async () => true),
    pieceBelongsToArtist: vi.fn(async () => true),
    countRecentByEmail: vi.fn(async () => 0),
    countRecentByIp: vi.fn(async () => 0),
    insertMessage: vi.fn(async () => ({ error: null })),
    notifyArtist: vi.fn(async () => undefined),
    ...overrides,
  };
}

describe("room message validation and rate limits", () => {
  it("exposes only the eight Studio message columns, not IP or account identity", () => {
    expect(ROOM_MESSAGE_STUDIO_COLUMNS.split(", ")).toEqual([
      "id", "artist_id", "sender_name", "sender_email", "body", "piece_id", "created_at", "read_at",
    ]);
  });
  it("clears IPs strictly older than 30 days", () => {
    expect(roomMessageIpCutoff(Date.parse("2026-12-01T03:05:00Z"))).toBe("2026-11-01T03:05:00.000Z");
  });
  it("accepts a valid message and stores trimmed fields", async () => {
    const deps = makeDeps();
    const res = await processRoomMessage(
      {
        artistId,
        senderName: "  Ana Morales  ",
        senderEmail: "Ana@Example.com ",
        body: "  Hi Mara, is this painting still available?  ",
        pieceId: "piece-1",
        website: "",
      },
      "203.0.113.10",
      deps,
    );
    expect(res).toEqual({ ok: true });
    expect(deps.insertMessage).toHaveBeenCalledWith({
      artistId,
      senderName: "Ana Morales",
      senderEmail: "ana@example.com",
      body: "Hi Mara, is this painting still available?",
      pieceId: "piece-1",
      senderIp: "203.0.113.10",
    });
  });

  it("silently succeeds on honeypot without inserting", async () => {
    const deps = makeDeps();
    const res = await processRoomMessage(
      {
        artistId,
        senderName: "Bot",
        senderEmail: "bot@example.com",
        body: "Short",
        website: "https://spam.example",
      },
      null,
      deps,
    );
    expect(res).toEqual({ ok: true });
    expect(deps.insertMessage).not.toHaveBeenCalled();
  });

  it("rejects empty name, invalid email, short body, and overly long body", async () => {
    const deps = makeDeps();
    for (const bad of [
      { senderName: "   ", senderEmail: "a@b.com", body: "Hello there, interested!" },
      { senderName: "Ana", senderEmail: "not-an-email", body: "Hello there, interested!" },
      { senderName: "Ana", senderEmail: "a@b.com", body: "Too short" },
      { senderName: "Ana", senderEmail: "a@b.com", body: "a".repeat(2001) },
    ]) {
      const res = await processRoomMessage({ artistId, website: "", ...bad }, null, deps);
      expect(res).toEqual({ ok: false, error: "invalid" });
    }
    expect(deps.insertMessage).not.toHaveBeenCalled();
  });

  it("rejects a piece_id that does not belong to the artist", async () => {
    const deps = makeDeps({ pieceBelongsToArtist: vi.fn(async () => false) });
    const res = await processRoomMessage(
      {
        artistId,
        senderName: "Ana",
        senderEmail: "ana@example.com",
        body: "Is this piece available to ship?",
        pieceId: "other-artist-piece",
        website: "",
      },
      null,
      deps,
    );
    expect(res).toEqual({ ok: false, error: "invalid" });
    expect(deps.insertMessage).not.toHaveBeenCalled();
  });

  it("enforces max 5 messages per email per hour", async () => {
    const deps = makeDeps({ countRecentByEmail: vi.fn(async () => ROOM_MESSAGE_MAX_PER_HOUR) });
    const res = await processRoomMessage(
      {
        artistId,
        senderName: "Ana",
        senderEmail: "ana@example.com",
        body: "Checking on this piece again please.",
        website: "",
      },
      null,
      deps,
    );
    expect(res).toEqual({ ok: false, error: "rateLimited" });
    expect(deps.insertMessage).not.toHaveBeenCalled();
  });

  it("enforces max 5 messages per IP per hour when IP is present", async () => {
    const deps = makeDeps({ countRecentByIp: vi.fn(async () => ROOM_MESSAGE_MAX_PER_HOUR) });
    const res = await processRoomMessage(
      {
        artistId,
        senderName: "Ana",
        senderEmail: "ana@example.com",
        body: "Checking on this piece again please.",
        website: "",
      },
      "198.51.100.4",
      deps,
    );
    expect(res).toEqual({ ok: false, error: "rateLimited" });
    expect(deps.insertMessage).not.toHaveBeenCalled();
  });

  it("extracts client IP from cf-connecting-ip or x-forwarded-for", () => {
    expect(extractClientIp(new Headers({ "cf-connecting-ip": "203.0.113.5" }))).toBe("203.0.113.5");
    expect(extractClientIp(new Headers({ "x-forwarded-for": "198.51.100.1, 10.0.0.1" }))).toBe("198.51.100.1");
    expect(extractClientIp(new Headers())).toBeNull();
  });
});