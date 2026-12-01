ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS signature_path text NULL,
  ADD COLUMN IF NOT EXISTS default_coa_template text NOT NULL DEFAULT 'classic' CHECK (default_coa_template IN ('classic', 'minimal', 'room', 'bilingual')),
  ADD COLUMN IF NOT EXISTS stamp_url text NULL;

CREATE TABLE public.certificates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  certificate_code text NOT NULL UNIQUE,
  artist_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  piece_id text NOT NULL REFERENCES public.pieces(id) ON DELETE CASCADE,
  template text NOT NULL DEFAULT 'classic' CHECK (template IN ('classic', 'minimal', 'room', 'bilingual')),
  language text NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'es', 'both')),
  edition_number integer NULL CHECK (edition_number IS NULL OR edition_number > 0),
  edition_size integer NULL CHECK (edition_size IS NULL OR edition_size > 0),
  collector_name text NULL,
  fields jsonb NOT NULL DEFAULT '{}'::jsonb,
  signature_url text NULL,
  status text NOT NULL DEFAULT 'valid' CHECK (status IN ('valid', 'revoked', 'replaced')),
  replaced_by uuid NULL REFERENCES public.certificates(id) ON DELETE SET NULL,
  issued_at timestamptz NOT NULL DEFAULT now(),
  revoked_at timestamptz NULL,
  sample boolean NOT NULL DEFAULT false
);

CREATE INDEX certificates_artist_issued_idx ON public.certificates (artist_id, issued_at DESC);
CREATE INDEX certificates_piece_id_idx ON public.certificates (piece_id);
CREATE UNIQUE INDEX certificates_piece_edition_unique_idx
  ON public.certificates (piece_id, edition_number)
  WHERE status = 'valid' AND edition_number IS NOT NULL;

GRANT SELECT, INSERT, UPDATE ON public.certificates TO authenticated;
GRANT ALL ON public.certificates TO service_role;

ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Artists and admins can view certificates"
  ON public.certificates FOR SELECT TO authenticated
  USING (
    ((select auth.uid()) = artist_id AND (select public.has_role((select auth.uid()), 'artist')))
    OR (select public.has_role((select auth.uid()), 'admin'))
  );

CREATE POLICY "Artists can issue their own certificates"
  ON public.certificates FOR INSERT TO authenticated
  WITH CHECK (
    (select auth.uid()) = artist_id
    AND (select public.has_role((select auth.uid()), 'artist'))
  );

CREATE POLICY "Artists and admins can update certificates"
  ON public.certificates FOR UPDATE TO authenticated
  USING (
    ((select auth.uid()) = artist_id AND (select public.has_role((select auth.uid()), 'artist')))
    OR (select public.has_role((select auth.uid()), 'admin'))
  )
  WITH CHECK (
    ((select auth.uid()) = artist_id AND (select public.has_role((select auth.uid()), 'artist')))
    OR (select public.has_role((select auth.uid()), 'admin'))
  );

CREATE POLICY "Artists read own signatures"
  ON storage.objects FOR SELECT TO authenticated
  USING (bucket_id = 'artist-signatures' AND (storage.foldername(name))[1] = (select auth.uid())::text);

CREATE POLICY "Artists upload own signatures"
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'artist-signatures' AND (storage.foldername(name))[1] = (select auth.uid())::text);

CREATE POLICY "Artists update own signatures"
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'artist-signatures' AND (storage.foldername(name))[1] = (select auth.uid())::text);

CREATE POLICY "Artists delete own signatures"
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'artist-signatures' AND (storage.foldername(name))[1] = (select auth.uid())::text);

CREATE OR REPLACE FUNCTION public.verify_certificate(p_code text)
RETURNS TABLE (
  certificate_code text,
  status text,
  issued_at timestamptz,
  revoked_at timestamptz,
  replaced_by_code text,
  artist_name text,
  artist_handle text,
  room_color text,
  piece_id text,
  piece_title text,
  piece_year integer,
  medium text,
  specialty text,
  materials text,
  dimensions text,
  format text,
  edition_number integer,
  edition_size integer,
  piece_image text,
  place text,
  sample boolean
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  SELECT
    c.certificate_code,
    c.status,
    c.issued_at,
    c.revoked_at,
    rep.certificate_code AS replaced_by_code,
    coalesce(nullif(c.fields->>'artist_name', ''), p.display_name) AS artist_name,
    r.handle AS artist_handle,
    coalesce(r.room_color, 'cream') AS room_color,
    c.piece_id,
    coalesce(nullif(c.fields->>'title', ''), pc.title) AS piece_title,
    coalesce((c.fields->>'year')::integer, pc.year) AS piece_year,
    coalesce(nullif(c.fields->>'medium', ''), pc.medium) AS medium,
    coalesce(c.fields->>'specialty', '') AS specialty,
    coalesce(c.fields->>'materials', '') AS materials,
    coalesce(nullif(c.fields->>'dimensions', ''), pc.size) AS dimensions,
    coalesce(nullif(c.fields->>'format', ''), pc.format_id) AS format,
    c.edition_number,
    c.edition_size,
    coalesce(nullif(c.fields->>'piece_image', ''), pc.images[1]) AS piece_image,
    coalesce(nullif(c.fields->>'place', ''), p.city) AS place,
    c.sample
  FROM public.certificates c
  JOIN public.profiles p ON p.id = c.artist_id
  LEFT JOIN public.rooms r ON r.id = c.artist_id
  LEFT JOIN public.pieces pc ON pc.id = c.piece_id
  LEFT JOIN public.certificates rep ON rep.id = c.replaced_by
  WHERE upper(trim(c.certificate_code)) = upper(trim(p_code))
  LIMIT 1;
$$;

GRANT EXECUTE ON FUNCTION public.verify_certificate(text) TO anon, authenticated, service_role;

CREATE OR REPLACE FUNCTION public.reissue_certificate(
  p_old_id uuid,
  p_new_code text,
  p_template text,
  p_language text,
  p_edition_number integer,
  p_edition_size integer,
  p_collector_name text,
  p_fields jsonb,
  p_signature_url text
)
RETURNS public.certificates
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
  v_old public.certificates;
  v_new public.certificates;
  v_uid uuid := auth.uid();
BEGIN
  IF v_uid IS NULL OR NOT public.has_role(v_uid, 'artist'::public.app_role) THEN
    RAISE EXCEPTION 'Artist account required' USING ERRCODE = '42501';
  END IF;

  SELECT * INTO v_old FROM public.certificates WHERE id = p_old_id AND artist_id = v_uid FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Certificate not found';
  END IF;

  UPDATE public.certificates
  SET status = 'replaced', revoked_at = coalesce(revoked_at, now())
  WHERE id = v_old.id;

  INSERT INTO public.certificates (
    certificate_code, artist_id, piece_id, template, language,
    edition_number, edition_size, collector_name, fields, signature_url, status
  ) VALUES (
    p_new_code, v_uid, v_old.piece_id, p_template, p_language,
    p_edition_number, p_edition_size, p_collector_name, p_fields, p_signature_url, 'valid'
  ) RETURNING * INTO v_new;

  UPDATE public.certificates
  SET replaced_by = v_new.id
  WHERE id = v_old.id;

  RETURN v_new;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.reissue_certificate(uuid, text, text, text, integer, integer, text, jsonb, text) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.reissue_certificate(uuid, text, text, text, integer, integer, text, jsonb, text) TO authenticated, service_role;

INSERT INTO public.certificates (
  certificate_code, artist_id, piece_id, template, language,
  edition_number, edition_size, collector_name, fields, status, issued_at, sample
) VALUES
(
  'QDR-2026-000101',
  '00000000-0000-4000-8000-000000000001',
  'p1',
  'classic',
  'both',
  1,
  1,
  'Private Collector',
  jsonb_build_object(
    'artist_name', 'Mara Solís',
    'title', 'Siesta en rosa',
    'year', 2026,
    'medium', 'Painting',
    'specialty', 'Acrylic',
    'materials', 'Acrylic on cotton canvas',
    'dimensions', '60 × 75 cm',
    'format', 'format:original',
    'place', 'Tegucigalpa',
    'statement_en', 'I hereby certify that this is an original work created by me.',
    'statement_es', 'Certifico que esta es una obra original creada por mí.',
    'notes', 'Keep out of direct sunlight.'
  ),
  'valid',
  '2026-10-12T15:00:00Z',
  true
),
(
  'QDR-2026-000102',
  '00000000-0000-4000-8000-000000000002',
  'p6',
  'room',
  'en',
  1,
  1,
  'Private Collector',
  jsonb_build_object(
    'artist_name', 'Tito Mejía',
    'title', 'Little cup, big hug',
    'year', 2026,
    'medium', 'Sculpture & objects',
    'specialty', 'Ceramics',
    'materials', 'Hand-thrown stoneware, matte glaze',
    'dimensions', '9 cm tall',
    'format', 'format:functional-object',
    'place', 'San Pedro Sula',
    'statement_en', 'I hereby certify that this is an original work created by me.',
    'statement_es', 'Certifico que esta es una obra original creada por mí.',
    'notes', 'Hand wash recommended.'
  ),
  'valid',
  '2026-10-18T17:30:00Z',
  true
)
ON CONFLICT (certificate_code) DO NOTHING;