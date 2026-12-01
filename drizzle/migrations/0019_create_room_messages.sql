CREATE TABLE public.room_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  artist_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  sender_name text NOT NULL CHECK (char_length(sender_name) BETWEEN 1 AND 80),
  sender_email text NOT NULL CHECK (char_length(sender_email) BETWEEN 3 AND 254),
  body text NOT NULL CHECK (char_length(body) BETWEEN 10 AND 2000),
  piece_id text NULL REFERENCES public.pieces(id) ON DELETE SET NULL,
  sender_user_id uuid NULL REFERENCES auth.users(id) ON DELETE SET NULL,
  sender_ip text NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  read_at timestamptz NULL
);

CREATE INDEX room_messages_artist_created_idx
  ON public.room_messages (artist_id, created_at DESC);

CREATE INDEX room_messages_email_created_idx
  ON public.room_messages (lower(sender_email), created_at DESC);

CREATE INDEX room_messages_ip_created_idx
  ON public.room_messages (sender_ip, created_at DESC)
  WHERE sender_ip IS NOT NULL;

GRANT SELECT, UPDATE (read_at) ON public.room_messages TO authenticated;
GRANT ALL ON public.room_messages TO service_role;

ALTER TABLE public.room_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Artists can read their own room messages"
  ON public.room_messages
  FOR SELECT
  TO authenticated
  USING ((SELECT auth.uid()) = artist_id);

CREATE POLICY "Artists can mark their own room messages as read"
  ON public.room_messages
  FOR UPDATE
  TO authenticated
  USING ((SELECT auth.uid()) = artist_id)
  WITH CHECK ((SELECT auth.uid()) = artist_id);