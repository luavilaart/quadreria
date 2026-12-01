CREATE TABLE public.visitor_newsletter_signups (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 254 AND email = lower(btrim(email)) AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
 language text NOT NULL DEFAULT 'en' CHECK (language IN ('en', 'es')),
 created_at timestamptz NOT NULL DEFAULT now(),
 source text NOT NULL DEFAULT 'footer' CHECK (source = 'footer')
);
GRANT ALL ON public.visitor_newsletter_signups TO service_role;
REVOKE ALL ON public.visitor_newsletter_signups FROM anon, authenticated;
ALTER TABLE public.visitor_newsletter_signups ENABLE ROW LEVEL SECURITY;
CREATE UNIQUE INDEX visitor_newsletter_signups_email_lower_key ON public.visitor_newsletter_signups (lower(email));