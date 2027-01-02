// Cari lagu lalu kembalikan HANYA id untuk player resmi; link unduhan dari API tidak diteruskan.
const SRC = {
  spotify: { api: 'https://api.nexray.loc.cc/downloader/spotifyplay', id: /open\.spotify\.com\/(?:intl-\w+\/)?track\/([A-Za-z0-9]{22})/ },
  yt: { api: 'https://api.nexray.loc.cc/downloader/ytplay', id: /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/|ytimg\.com\/vi\/)([\w-]{11})/ },
};

exports.handler = async function (event) {
  const reply = (statusCode, body) => ({ statusCode, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }, body: JSON.stringify(body) });
  const { src = '', q = '' } = event.queryStringParameters || {};
  const s = Object.prototype.hasOwnProperty.call(SRC, src) && SRC[src];
  if (!s || !q.trim() || q.length > 150) return reply(400, { status: false });
  try {
    const res = await fetch(s.api + '?' + new URLSearchParams({ q: q.trim() }), { signal: AbortSignal.timeout(9000) });
    const data = await res.json();
    const m = res.ok && JSON.stringify(data).match(s.id);
    if (!m) return reply(404, { status: false });
    const r = [].concat(data.result || [])[0] || {};
    return reply(200, { status: true, id: m[1], title: String(r.title || '').slice(0, 180) });
  } catch (_) {
    return reply(502, { status: false });
  }
};
