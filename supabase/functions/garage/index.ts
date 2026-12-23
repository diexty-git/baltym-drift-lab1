const headers = {
  'Access-Control-Allow-Origin': 'https://diexty-git.github.io',
  'Access-Control-Allow-Headers': 'content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store',
  'Content-Type': 'application/json',
};
const response = (data: unknown, status=200) => new Response(JSON.stringify(data),{status,headers});

// The high-entropy garage capability is the credential, never a public player ID.
Deno.serve(async req => {
  if (req.method === 'OPTIONS') return new Response(null,{headers});
  if (req.method !== 'POST') return response({},405);
  if (Number(req.headers.get('content-length')) > 150000) return response({},413);
  try {
    const {secret,expected,snapshot} = await req.json();
    if (typeof secret !== 'string' || !/^[0-9a-f]{32}$/.test(secret) ||
        !Number.isSafeInteger(expected) || expected < 0) return response({},400);
    if (snapshot !== null) {
      if (typeof snapshot !== 'string' || snapshot.length > 65536) return response({},400);
      const data = JSON.parse(snapshot);
      if (data.format !== 'baltym-save' || data.version !== 1 ||
          !Array.isArray(data.profile?.garage)) return response({},400);
    }
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    const result = await fetch(Deno.env.get('SUPABASE_URL') + '/rest/v1/rpc/baltym_sync', {
      method:'POST', headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({secret,expected,snapshot})
    });
    if (!result.ok) return response({},503);
    return response(await result.json());
  } catch { return response({},400); }
});
