import { describe, expect, it } from "vitest";
import { homeWallPieces } from "@/lib/home-wall";

const piece = { media_type: "image", images: ["/art.jpg"], review_status: "approved", status: "available", created_at: "2026-12-02", favorites: 0 };

describe("Home wall selection", () => {
  it("shows six pieces", () => {
    expect(homeWallPieces(Array.from({ length: 8 }, (_, id) => ({ ...piece, id })))).toHaveLength(6);
  });
  it("excludes missing images and unapproved or private pieces", () => {
    expect(homeWallPieces([{ ...piece, images: [] }, { ...piece, review_status: "pending" }, { ...piece, status: "hidden" }, { ...piece, status: "draft" }, { ...piece, media_type: "audio" }, { ...piece, id: "visible" }])).toEqual([{ ...piece, id: "visible" }]);
  });
  it("preserves explicitly marked abstract sample artwork", () => {
    expect(homeWallPieces([{ ...piece, images: [], sample: true }])).toHaveLength(1);
  });
  it("ranks favorites first and newest on ties", () => {
    const items = [{ ...piece, id: "old", created_at: "2026-01-01" }, { ...piece, id: "new" }, { ...piece, id: "popular", favorites: 4, created_at: "2026-01-01" }];
    expect(homeWallPieces(items).map(p => p.id)).toEqual(["popular", "new", "old"]);
  });
});