-- MB Lines — جداول الموقع (تُنشأ مرة واحدة في مشروع Supabase الحالي)
create table if not exists ln_profiles(
  id uuid primary key references auth.users on delete cascade,
  email text, name text, username text, role text not null default 'staff',
  approved boolean not null default false, created_at timestamptz default now());
create unique index if not exists ln_profiles_username on ln_profiles(lower(username)) where username is not null and username<>'';
create table if not exists ln_records(
  id text primary key, kind text not null, owner text not null, assignee text,
  data jsonb not null default '{}', updated_at bigint not null, deleted boolean not null default false);
create index if not exists ln_records_upd on ln_records(updated_at);
alter table ln_profiles enable row level security;
alter table ln_records enable row level security;
create or replace function ln_is_admin() returns boolean language sql security definer stable set search_path=public as
  $$ select coalesce(auth.jwt()->>'email','')='mrbasem2781989@gmail.com'
        or exists(select 1 from ln_profiles where id=auth.uid() and role='admin' and approved) $$;
create or replace function ln_is_member() returns boolean language sql security definer stable set search_path=public as
  $$ select ln_is_admin() or exists(select 1 from ln_profiles where id=auth.uid() and approved) $$;
-- login by username: returns the email for a username (safe: only returns an email, no data)
create or replace function ln_login_email(p_user text) returns text language sql security definer stable set search_path=public as
  $$ select email from ln_profiles where lower(username)=lower(p_user) limit 1 $$;
drop policy if exists p_sel on ln_profiles;
drop policy if exists p_ins on ln_profiles;
drop policy if exists p_upd on ln_profiles;
create policy p_sel on ln_profiles for select using(id=auth.uid() or ln_is_member() or ln_is_admin());
create policy p_ins on ln_profiles for insert with check((id=auth.uid() and role='staff') or ln_is_admin());
create policy p_upd on ln_profiles for update using(ln_is_admin());
-- كل الأعضاء (المدير والموظفين) يشوفوا ويعدّلوا نفس العملاء والمهام
drop policy if exists r_sel on ln_records;
drop policy if exists r_ins on ln_records;
drop policy if exists r_upd on ln_records;
create policy r_sel on ln_records for select using(ln_is_member() or ln_is_admin());
create policy r_ins on ln_records for insert with check(ln_is_member() or ln_is_admin());
create policy r_upd on ln_records for update using(ln_is_member() or ln_is_admin());
grant execute on function ln_login_email(text) to anon, authenticated;
-- المدير يقدر يعيّن كلمة مرور أي حساب من صفحة الإدارة
create extension if not exists pgcrypto with schema extensions;
create or replace function ln_set_password(p_user uuid, p_pass text) returns void language plpgsql security definer set search_path=public as
$$
begin
  if not ln_is_admin() then raise exception 'forbidden'; end if;
  update auth.users set encrypted_password = extensions.crypt(p_pass, extensions.gen_salt('bf')) where id = p_user;
end $$;
grant execute on function ln_set_password(uuid, text) to authenticated;
grant select, insert, update on ln_profiles, ln_records to authenticated;
