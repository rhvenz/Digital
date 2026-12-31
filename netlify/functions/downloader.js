// Proxy cadangan bila browser diblokir CORS
const API = 'https://api.nexray.loc.cc/downloader/aio';

function isValidTarget(raw) {
  if (!raw || raw.length > 600) return false;
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:' || u.username || u.password) return false;
    const h = u.hostname.toLowerCase();
    if (h === 'localhost' || h.endsWith('.local') || /^(\d{1,3}\.){3}\d{1,3}$/.test(h)) return false;
    return true;
  } catch (_) {
    return false;
  }
}

exports.handler = async function (event) {
  const reply = (statusCode, body) => ({ statusCode, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, body: JSON.stringify(body) });
  const { url = '' } = event.queryStringParameters || {};
  if (!isValidTarget(url)) return reply(400, { status: false, message: 'URL tidak valid.' });
  try {
    const res = await fetch(API + '?' + new URLSearchParams({ url }), { signal: AbortSignal.timeout(25000) });
    let data;
    try { data = await res.json(); }
    catch (_) { return reply(502, { status: false, message: 'Respons server media tidak valid.' }); }
    return reply(res.status, data);
  } catch (err) {
    if (err && err.name === 'TimeoutError') return reply(504, { status: false, message: 'Server media melewati batas waktu.' });
    return reply(502, { status: false, message: 'Tidak dapat terhubung ke server media.' });
  }
};
