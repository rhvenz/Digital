const API_BASE = 'https://satriam.satriadeveloperz.workers.dev';

exports.handler = async function (event) {
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
  const reply = (statusCode, body) => ({ statusCode, headers, body: JSON.stringify(body) });
  if (event.httpMethod !== 'POST') return reply(405, { success: false, message: 'Method tidak diizinkan.' });

  let body;
  try { const rawBody = event.isBase64Encoded ? Buffer.from(event.body || '', 'base64').toString('utf8') : (event.body || '{}'); body = JSON.parse(rawBody); }
  catch (_) { return reply(400, { success: false, message: 'Payload JSON tidak valid.' }); }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return reply(400, { success: false, message: 'Email tidak valid.' });
  }

  let path, payload = { email };
  if (body.action === 'send-link') {
    path = '/api/satriam/send-link';
  } else if (body.action === 'verify-link') {
    // Match the documented scraper flow: pass the complete URL unchanged.
    // Never rebuild Firebase action URLs; doing so can invalidate signed links.
    const magicLink = typeof body.magicLink === 'string' ? body.magicLink.trim() : '';
    if (!magicLink || magicLink.length > 5000) {
      return reply(400, { success: false, message: 'Masukkan URL Magic Link lengkap dari email.' });
    }

    let parsed;
    try { parsed = new URL(magicLink); }
    catch (_) { return reply(400, { success: false, message: 'Magic Link harus berupa URL lengkap.' }); }

    const allowedHosts = new Set([
      'alight-creative.firebaseapp.com',
      'alightcreative.com',
      'www.alightcreative.com'
    ]);
    if (parsed.protocol !== 'https:' || parsed.username || parsed.password || (parsed.port && parsed.port !== '443') || !allowedHosts.has(parsed.hostname)) {
      return reply(400, { success: false, message: 'Gunakan URL HTTPS resmi Alight Motion dari email akun.' });
    }

    path = '/api/satriam/verify-link';
    payload.magicLink = magicLink;
  } else {
    return reply(400, { success: false, message: 'Aksi tidak dikenal.' });
  }

  try {
    const response = await fetch(API_BASE + path, {
      method: 'POST',
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Mobile Safari/537.36',
        'Accept-Language': 'id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7',
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Origin': API_BASE,
        'Referer': API_BASE + '/'
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000)
    });
    let data;
    try { data = await response.json(); }
    catch (_) { return reply(502, { success: false, message: 'Respons penyedia API tidak valid.' }); }
    if (!response.ok || data.success === false) {
      return reply(response.status >= 400 && response.status < 500 ? response.status : 502, {
        success: false,
        message: typeof data.message === 'string' ? data.message : 'Penyedia API menolak permintaan.'
      });
    }

    // Never return provider-issued authentication tokens to the browser.
    const safe = { success: true, message: data.message || 'Permintaan berhasil.' };
    if (typeof data.email === 'string') safe.email = data.email;
    if (typeof data.uid === 'string') safe.uid = data.uid;
    if (typeof data.membershipStatus === 'string') safe.membershipStatus = data.membershipStatus;
    if (typeof data.planName === 'string') safe.planName = data.planName;
    if (typeof data.orderId === 'string') safe.orderId = data.orderId;
    if (typeof data.validUntil === 'string') safe.validUntil = data.validUntil;
    if (typeof data.premium === 'boolean') safe.premium = data.premium;
    return reply(200, safe);
  } catch (error) {
    return reply(502, { success: false, message: error.name === 'TimeoutError' ? 'Penyedia API melewati batas waktu.' : 'Tidak dapat terhubung ke penyedia API.' });
  }
};
