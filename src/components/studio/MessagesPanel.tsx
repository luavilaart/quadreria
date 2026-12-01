import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import { Check, Mail } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { QButton } from "@/components/q/QButton";
import { useMessagesCopy } from "@/i18n/messages";
import { useLang } from "@/i18n";
import type { StudioData } from "@/lib/studio";
import { Panel } from "./ui";
import { ROOM_MESSAGE_STUDIO_COLUMNS } from "@/lib/room-messages";

export type RoomMessageRow = {
  id: string;
  sender_name: string;
  sender_email: string;
  body: string;
  piece_id: string | null;
  created_at: string;
  read_at: string | null;
};

export const roomMessagesQuery = (artistId: string) => ({
  queryKey: ["studio-room-messages", artistId] as const,
  enabled: Boolean(artistId),
  queryFn: async (): Promise<RoomMessageRow[]> => {
    const { data, error } = await supabase
      .from("room_messages")
      .select(ROOM_MESSAGE_STUDIO_COLUMNS)
      .eq("artist_id", artistId)
      .order("created_at", { ascending: false })
      .limit(100);
    if (error) throw error;
    return data ?? [];
  },
});

export function MessagesPanel({ data, owner }: { data: StudioData; owner: string }) {
  const m = useMessagesCopy();
  const lang = useLang();
  const qc = useQueryClient();
  const { data: rows = [], isPending } = useQuery(roomMessagesQuery(owner));
  const [markingId, setMarkingId] = useState<string | null>(null);
  const handle = data.room?.handle ?? "";
  const piecesById = new Map(data.pieces.map((p) => [p.id, p]));

  async function markAsRead(id: string) {
    setMarkingId(id);
    try {
      const { error } = await supabase
        .from("room_messages")
        .update({ read_at: new Date().toISOString() })
        .eq("id", id);
      if (error) throw error;
      await qc.invalidateQueries({ queryKey: ["studio-room-messages", owner] });
    } catch {
      toast.error(m.errorUnavailable);
    } finally {
      setMarkingId(null);
    }
  }

  const fmtDate = (iso: string) =>
    new Intl.DateTimeFormat(lang === "es" ? "es-HN" : "en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));

  return (
    <Panel title={m.studioTitle} hint={m.studioSubtitle}>
      {isPending ? null : rows.length === 0 ? (
        <p className="rounded-2xl border border-line bg-wall/60 p-6 text-sm text-stone">{m.studioEmpty}</p>
      ) : (
        <ul className="space-y-4">
          {rows.map((row) => {
            const piece = row.piece_id ? piecesById.get(row.piece_id) : undefined;
            const isUnread = !row.read_at;
            return (
              <li
                key={row.id}
                className={`rounded-2xl border p-5 ${isUnread ? "border-tomato bg-card" : "border-line bg-wall/40"}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-medium text-ink">{row.sender_name}</p>
                      {isUnread && (
                        <span className="label rounded-full bg-tomato px-2.5 py-0.5 text-ink">{m.unread}</span>
                      )}
                    </div>
                    <a
                      href={`mailto:${row.sender_email}`}
                      className="link mt-1 inline-flex items-center gap-1.5 break-all text-sm"
                    >
                      <Mail aria-hidden className="size-3.5 shrink-0" />
                      {row.sender_email}
                    </a>
                  </div>
                  <p className="text-xs text-stone">{fmtDate(row.created_at)}</p>
                </div>

                {piece && handle && (
                  <p className="mt-3 text-xs text-stone">
                    {m.aboutLabel}:{" "}
                    <Link
                      to="/a/$handle/p/$id"
                      params={{ handle, id: piece.id }}
                      className="link"
                    >
                      {piece.title}
                    </Link>
                  </p>
                )}

                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink">{row.body}</p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${row.sender_email}`}
                    className="btn btn-ghost !min-h-11 !px-4 !py-2 text-xs"
                  >
                    {m.replyTo}
                  </a>
                  {isUnread && (
                    <QButton
                      onClick={() => void markAsRead(row.id)}
                      disabled={markingId === row.id}
                      className="btn-primary !min-h-11 !px-4 !py-2 text-xs"
                    >
                      <Check aria-hidden className="size-3.5" />
                      {markingId === row.id ? m.markingRead : m.markRead}
                    </QButton>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}