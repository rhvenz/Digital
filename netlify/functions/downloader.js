// Proxy cadangan bila browser diblokir CORS
const API = 'https://api.nexray.loc.cc/downloader/aio';

exports.handler = async function (event) {
  const reply = (statusCode, body) => ({ statusCode, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(body) });
  const { url = '' } = event.queryStringParameters || {};
  if (!/^https:\/\//i.test(url) || url.length > 600) return reply(400, { status: false });
  try {
    const res = await fetch(API + '?' + new URLSearchParams({ url }), { signal: AbortSignal.timeout(25000) });
    return reply(res.status, await res.json());
  } catch (_) {
    return reply(504, { status: false });
  }
};
