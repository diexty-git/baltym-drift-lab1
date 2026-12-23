begin;
create table baltym_private.rooms (
  code text primary key check(code ~ '^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$'),
  owner_hash bytea not null,
  details jsonb not null,
  expires timestamptz not null
);
alter table baltym_private.rooms enable row level security;
revoke all on baltym_private.rooms from public, anon, authenticated;
grant select,insert,update,delete on baltym_private.rooms to service_role;
create index rooms_expiry on baltym_private.rooms(expires);

create function public.baltym_rooms(kind text, cursor_code text, token text, listing jsonb)
returns jsonb language plpgsql security invoker set search_path = '' as $$
declare
  k bytea;
  items jsonb;
begin
  delete from baltym_private.rooms where expires <= now();
  if kind = 'write' then
    if token is null or token !~ '^[0-9a-f]{32}$' then raise exception 'invalid token'; end if;
    k := sha256(convert_to(token,'UTF8'));
    if listing is null then
      delete from baltym_private.rooms where code=cursor_code and owner_hash=k;
    else
      insert into baltym_private.rooms as r values(cursor_code,k,listing,now()+interval '30 seconds')
      on conflict(code) do update set details=excluded.details, expires=excluded.expires
      where r.owner_hash=k;
    end if;
    return jsonb_build_object('ok',found);
  end if;
  select coalesce(jsonb_agg(details || jsonb_build_object('code',code) order by code),'[]') into items
  from (select code,details from baltym_private.rooms
    where expires>now() and code>cursor_code
      and (kind='all' or (kind='meet')=((details->>'track')::int=4))
    order by code limit 25) page;
  return jsonb_build_object('rooms',items-24,'more',jsonb_array_length(items)>24);
end $$;
revoke all on function public.baltym_rooms(text,text,text,jsonb) from public, anon, authenticated;
grant execute on function public.baltym_rooms(text,text,text,jsonb) to service_role;
commit;