ALTER TABLE public.pieces
  ADD COLUMN signed_where text NOT NULL DEFAULT '',
  ADD COLUMN condition text NOT NULL DEFAULT '',
  ADD COLUMN framed boolean DEFAULT NULL,
  ADD COLUMN ready_to_hang boolean DEFAULT NULL,
  ADD COLUMN certificate boolean NOT NULL DEFAULT false,
  ADD CONSTRAINT pieces_condition_check CHECK (condition IN ('', 'new', 'excellent', 'good', 'fair'));