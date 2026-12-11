CREATE OR REPLACE FUNCTION public.dev_keepalive_ping()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = ''
AS $$
  SELECT true;
$$;

REVOKE ALL ON FUNCTION public.dev_keepalive_ping() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.dev_keepalive_ping() TO anon;

NOTIFY pgrst, 'reload schema';
