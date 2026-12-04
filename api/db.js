export default async function handler(req, res) {
  const SB_URL = 'https://cvjlaksjjsriicsxbwyg' + '.supabase.co';
  const SB_KEY = 'sb_publishable_y5tl3qmiHTmck6H7JaJ4Fg_vZpNXoy-';
  const { path, method = 'GET', body } = req.body || {};

  try {
    const r = await fetch(`${SB_URL}/rest/v1/${path}`, {
      method,
      headers: {
        'apikey': SB_KEY,
        'Authorization': 'Bearer ' + SB_KEY,
        'Content-Type': 'application/json',
        'Prefer': 'return=representation'
      },
      body: body ? JSON.stringify(body) : undefined
    });
    const text = await r.text();
    return res.status(r.status).send(text);
  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
