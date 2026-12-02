type WallPiece = {
  media_type: string;
  images: string[];
  review_status: string;
  status: string;
  created_at: string;
  favorites: number;
  sample?: boolean;
};

/** Only approved, visible images belong on the public home wall. */
export function homeWallPieces<P extends WallPiece>(pieces: P[], max = 6): P[] {
  return pieces
    .filter(p => p.media_type === "image" && (p.images.some(Boolean) || p.sample === true) && p.review_status === "approved" && !["hidden", "draft"].includes(p.status))
    .sort((a, b) => b.favorites - a.favorites || (Date.parse(b.created_at) || 0) - (Date.parse(a.created_at) || 0))
    .slice(0, max);
}