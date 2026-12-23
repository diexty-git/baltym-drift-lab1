begin;
create schema if not exists baltym_private;
revoke all on schema baltym_private from public, anon, authenticated;
create table baltym_private.garages (
  code_hash bytea primary key,
  created_at timestamptz not null default now(),
  revision bigint not null default 1,
  saved_at timestamptz not null default now(),
  payload text not null check (octet_length(payload) between 2 and 131072)
);
alter table baltym_private.garages enable row level security;
revoke all on baltym_private.garages from public, anon, authenticated;

-- The random recovery code grants access across devices. No enumeration,
-- direct table access, or unconditional update is allowed.
create function public.baltym_sync(secret text, expected bigint, snapshot text)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  k bytea;
  item baltym_private.garages%rowtype;
begin
  if secret is null or secret !~ '^[0-9a-f]{32}$' then
    raise exception 'invalid request';
  end if;
  k := sha256(convert_to(secret, 'UTF8'));
  if snapshot is null then
    select * into item from baltym_private.garages where code_hash = k;
    if not found then return jsonb_build_object('error','missing'); end if;
  else
    if octet_length(snapshot)>131072 or (snapshot::jsonb ->> 'format') is distinct from 'baltym-save' then
      raise exception 'invalid save';
    end if;
    if expected = 0 then
      perform pg_advisory_xact_lock(83426107);
      if (select count(*) from baltym_private.garages where created_at > now()-interval '1 hour') >= 200
        then return jsonb_build_object('error','limit'); end if;
      insert into baltym_private.garages(code_hash,payload)
        values(k,snapshot) on conflict do nothing returning * into item;
    else
      update baltym_private.garages set payload=snapshot, revision=revision+1, saved_at=now()
        where code_hash=k and revision=expected returning * into item;
    end if;
    if not found then
      select * into item from baltym_private.garages where code_hash=k;
      if not found or item.payload <> snapshot then return jsonb_build_object('error','conflict'); end if;
    end if;
  end if;
  return jsonb_build_object('revision',item.revision,'time',item.saved_at,'snapshot',item.payload);
end;
$$;
revoke all on function public.baltym_sync(text,bigint,text) from public,anon,authenticated;
grant execute on function public.baltym_sync(text,bigint,text) to service_role;
grant usage on schema baltym_private to service_role;
grant select,insert,update on baltym_private.garages to service_role;
create index garages_created on baltym_private.garages(created_at);
commit;
