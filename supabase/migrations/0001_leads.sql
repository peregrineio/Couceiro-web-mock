-- Pacheco Couceiro — leads table
-- Stores form submissions from /api/contact and /api/consultation
-- Run against the firm's Supabase project. Service-role only.

CREATE TABLE IF NOT EXISTS public.leads (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  preferred_language TEXT DEFAULT 'en',
  practice_area TEXT,
  message TEXT,
  preferred_office TEXT,
  tcpa_consent BOOLEAN NOT NULL DEFAULT FALSE,
  tcpa_consent_timestamp TIMESTAMPTZ,
  tcpa_consent_text TEXT,
  source TEXT DEFAULT 'website',
  source_page TEXT,
  utm_source TEXT,
  utm_medium TEXT,
  utm_campaign TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  status TEXT DEFAULT 'new'
);

ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Only the service-role key (used by /api routes) may read or write leads.
DROP POLICY IF EXISTS "Service role only" ON public.leads;
CREATE POLICY "Service role only"
  ON public.leads
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

CREATE INDEX IF NOT EXISTS leads_created_at_idx ON public.leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_status_idx ON public.leads (status);
