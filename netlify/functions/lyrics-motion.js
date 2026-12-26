// Proxy cadangan bila browser diblokir CORS
const API = 'https://api.ikyyxd.my.id/canvas/lyrics-motion';

exports.handler = async function (event) {
  const reply = (statusCode, body) => ({ statusCode, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(body) });
  const { query = '', theme = 'Magenta' } = event.queryStringParameters || {};
  if (!query.trim() || query.length > 150 || theme.length > 30) return reply(400, { success: false, message: 'Judul lagu tidak valid.' });
  const url = API + '?' + new URLSearchParams({ query, theme });
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(55000) });
    const type = res.headers.get('content-type') || '';
    if (res.ok && /^video\/|octet-stream/i.test(type)) return reply(200, { url });
    return reply(res.status, await res.json());
  } catch (_) {
    return reply(504, { success: false, message: 'Server lirik terlalu lama merespons. Coba lagi.' });
  }
};
