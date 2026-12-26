// Proxy cadangan bila browser diblokir CORS: teruskan multipart apa adanya
const TARGET = 'https://rfweb2apk.rfdevv.com/api/apk/build';

exports.handler = async function (event) {
  const reply = (statusCode, body) => ({ statusCode, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(body) });
  const type = event.headers['content-type'] || '';
  if (event.httpMethod !== 'POST' || !type.startsWith('multipart/form-data')) return reply(400, { success: false, message: 'Request tidak valid.' });
  try {
    const res = await fetch(TARGET, {
      method: 'POST',
      headers: { 'Content-Type': type },
      body: Buffer.from(event.body || '', event.isBase64Encoded ? 'base64' : 'utf8'),
      signal: AbortSignal.timeout(55000)
    });
    return reply(res.status, await res.json());
  } catch (_) {
    return reply(504, { success: false, message: 'Server build terlalu lama merespons. Coba lagi.' });
  }
};
