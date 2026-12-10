-- Adds priya@vikku.in as a Vikku admin (2026-12-10). Same list as AdminGate.jsx and the
-- admin-stats function; every crm_* table's policy calls crm_is_admin(), so this one
-- function is all the database needs. Safe to run more than once. Run in the Supabase SQL editor.

create or replace function crm_is_admin()
returns boolean
language sql stable as $$
  select lower(coalesce(auth.jwt() ->> 'email', '')) in (
    'sanikommuharshavardhanreddy6@gmail.com',
    'info@vikku.in',
    'priya@vikku.in'
  );
$$;
