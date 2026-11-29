-- Home View CRM: opt-out registry. Additive, safe with existing client notes.
create table if not exists public.email_opt_outs (
  workspace_id uuid not null references public.workspaces(id) on delete cascade,
  email text not null check (
     email=lower(trim(email))
     and position('@' in email)>1
     and char_length(email)<=320),
  reason text not null default 'Customer requested unsubscribe',
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  primary key (workspace_id,email)
);
alter table public.email_opt_outs enable row level security;
drop policy if exists "crm opt outs view members" on public.email_opt_outs;
create policy "crm opt outs view members" on public.email_opt_outs
  for select to authenticated using (public.crm_is_member(workspace_id));
drop policy if exists "crm opt outs record members" on public.email_opt_outs;
create policy "crm opt outs record members" on public.email_opt_outs
  for insert to authenticated with check (
    public.crm_is_member(workspace_id)
    and created_by=(select auth.uid())
  );
revoke all on public.email_opt_outs from anon;
grant select, insert on public.email_opt_outs to authenticated;
-- Opt-outs are immutable in the CRM; don't give sales reps delete/update permissions.
