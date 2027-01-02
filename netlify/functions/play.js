// Cari lagu, kembalikan id player resmi dan link unduhan audio (bila tersedia dari API).
const SRC = {
  spotify: { api: 'https://api.nexray.loc.cc/downloader/spotifyplay', id: /open\.spotify\.com\/(?:intl-\w+\/)?track\/([A-Za-z0-9]{22})/ },
  yt: { api: 'https://api.nexray.loc.cc/downloader/ytplay', id: /(?:youtube\.com\/(?:watch\?v=|shorts\/|embed\/)|youtu\.be\/|ytimg\.com\/vi\/)([\w-]{11})/ },
};

const SKIP_HOST = /(^|\.)(open\.spotify\.com|youtube\.com|youtu\.be|ytimg\.com|i\.scdn\.co|localhost|\.local)$/i;
const AUDIO_KEY = /(mp3|audio|download|dl_?url|^dl$)/i;
const SKIP_EXT = /\.(jpe?g|png|webp|gif|svg)(\?|$)/i;

function isSafeAudioUrl(raw) {
  if (typeof raw !== 'string' || raw.length > 1000) return false;
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:' || u.username || u.password) return false;
    if (/^(\d{1,3}\.){3}\d{1,3}$/.test(u.hostname) || SKIP_HOST.test(u.hostname)) return false;
    if (SKIP_EXT.test(u.pathname)) return false;
    return true;
  } catch (_) {
    return false;
  }
}

function findAudioUrl(node) {
  let preferred = '';
  let fallback = '';
  const walk = (val, key) => {
    if (preferred || val == null) return;
    if (typeof val === 'string') {
      if (!isSafeAudioUrl(val)) return;
      if (AUDIO_KEY.test(key) || /\.(mp3|m4a|ogg|aac|wav)(\?|$)/i.test(val) || /(mp3|audio)/i.test(val)) {
        preferred = val;
      } else if (!fallback && /url/i.test(key)) {
        fallback = val;
      }
      return;
    }
    if (Array.isArray(val)) {
      for (const item of val) walk(item, key);
      return;
    }
    if (typeof val === 'object') {
      for (const [k, v] of Object.entries(val)) walk(v, k);
    }
  };
  walk(node, '');
  return preferred || fallback;
}

exports.findAudioUrl = findAudioUrl;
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
    const audio = findAudioUrl(r) || findAudioUrl(data);
    return reply(200, { status: true, id: m[1], title: String(r.title || '').slice(0, 180), audio });
  } catch (_) {
    return reply(502, { status: false });
  }
};
