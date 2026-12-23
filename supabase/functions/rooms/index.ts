const origin = 'https://diexty-git.github.io';
const headers = {
  'Access-Control-Allow-Origin': origin,
  'Access-Control-Allow-Headers': 'content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Cache-Control': 'no-store',
  'Content-Type': 'application/json',
};
const reply = (data: unknown, status=200) => new Response(JSON.stringify(data),{status,headers});
const valid = /^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{6}$/;

// Public reads. Mutations require the per-session owner capability.
Deno.serve(async req => {
  if (req.headers.get('origin') !== origin) return reply({},403);
  if (req.method === 'OPTIONS') return new Response(null,{headers});
  const q = new URL(req.url).searchParams;
  let args;
  try {
    if (req.method === 'GET') {
      const kind = q.get('kind') || 'all', cursor_code = q.get('after') || '';
      if (!['all','race','meet'].includes(kind) || (cursor_code && !valid.test(cursor_code))) return reply({},400);
      args = {kind,cursor_code,token:null,listing:null};
    } else if (req.method === 'POST') {
      if (Number(req.headers.get('content-length'))>1024) return reply({},413);
      const {code,token,listing} = await req.json();
      if (typeof code !== 'string' || !valid.test(code) || typeof token !== 'string' ||
          !/^[0-9a-f]{32}$/.test(token)) return reply({},400);
      let clean = null;
      if (listing !== null) {
        const {host,track,seats,light,laps,direct} = listing;
        if (typeof host !== 'string' || !/^[a-zA-Zа-яА-ЯёЁ0-9 _.-]{1,14}$/.test(host) ||
            !Number.isInteger(light) || light<0 || light>4 || direct!==true ||
            !Number.isInteger(seats) || seats<1 ||
            (track===4 ? laps!==0 || seats>=20 :
              ![0,1,2,3].includes(track) || seats>=4 || code==='BALTYM' || ![0,1,2,3,5,10].includes(laps)))
          return reply({},400);
        clean = {host,track,seats,light,laps,direct};
      }
      args = {kind:'write',cursor_code:code,token,listing:clean};
    } else return reply({},405);
  } catch { return reply({},400); }
  try {
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const result = await fetch(Deno.env.get('SUPABASE_URL') + '/rest/v1/rpc/baltym_rooms', {
      method:'POST', headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify(args)
    });
    if (result.ok) return reply(await result.json());
  } catch {}
  return reply({},503);
});