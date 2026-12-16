-- ============================================================================
-- Fix: Vikku PM invite links always said "Project not found".
--
-- Since secure_pm_rls.sql, only a project's owner and members can read it or
-- add members, so someone following an invite link could neither see the
-- project nor join it. Joining now goes through pm_join_by_invite(), which
-- checks the link, the owner's member limit and existing membership, then adds
-- the signed-in user, all inside the database.
--
-- Invite links use their own secret (invite_token), not the project id: the id
-- is visible to clients through the share view (even PIN-locked), and joining
-- makes you a full member. The share view never returns invite_token.
--
-- Safe to run more than once. Run in the Supabase SQL editor.
-- ============================================================================

alter table pm_projects add column if not exists invite_token uuid not null default gen_random_uuid();
create unique index if not exists pm_projects_invite_token_key on pm_projects (invite_token);

-- Same as 20261126_security_fixes.sql, but never reveals invite_token.
create or replace function get_shared_project(p_token uuid, p_pin text default null)
returns jsonb language plpgsql security definer set search_path = public as $$
declare p pm_projects;
begin
  select * into p from pm_projects where share_token = p_token;
  if p.id is null then return null; end if;
  if pm_share_pin_ok(p_token, p_pin) then
    return (to_jsonb(p) - 'share_pin' - 'invite_token') || jsonb_build_object('has_share_pin', p.share_pin is not null);
  end if;
  return jsonb_build_object('id', p.id, 'name', p.name, 'has_share_pin', true, 'locked', true);
end $$;

-- Joins the signed-in user to the project behind an invite link.
-- Returns { status: notfound | owner | already | full | joined, id, slug, name }.
create or replace function pm_join_by_invite(p_token uuid)
returns jsonb language plpgsql security definer set search_path = public as $$
declare
  p pm_projects;
  uid uuid := auth.uid();
  members int;
  max_members int;
begin
  if uid is null then raise exception 'Sign in to join this project'; end if;
  select * into p from pm_projects where invite_token = p_token;
  if p.id is null then return jsonb_build_object('status', 'notfound'); end if;

  if p.user_id = uid then
    return jsonb_build_object('status', 'owner', 'id', p.id, 'slug', p.slug, 'name', p.name);
  end if;
  if exists (select 1 from pm_project_members m where m.project_id = p.id and m.user_id = uid) then
    return jsonb_build_object('status', 'already', 'id', p.id, 'slug', p.slug, 'name', p.name);
  end if;

  -- Owner counts as one member, as in the app (pm_project_members excludes the owner).
  select count(*) into members from pm_project_members m where m.project_id = p.id;
  max_members := (get_project_member_limit(p.id) ->> 'limit')::int;
  if members + 1 >= max_members then
    return jsonb_build_object('status', 'full', 'name', p.name);
  end if;

  insert into pm_project_members (project_id, user_id, email, role)
  values (p.id, uid, coalesce(auth.jwt() ->> 'email', ''), 'member');
  return jsonb_build_object('status', 'joined', 'id', p.id, 'slug', p.slug, 'name', p.name);
end $$;

revoke all on function pm_join_by_invite(uuid) from public, anon;
grant execute on function pm_join_by_invite(uuid) to authenticated;

notify pgrst, 'reload schema';
