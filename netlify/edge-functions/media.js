// Stream media sebagai unduhan (hanya dari CDN yang diizinkan)
const HOSTS = ['tiktokcdn.com', 'tiktokcdn-us.com', 'tiktokcdn-eu.com', 'tiktokv.com', 'cdninstagram.com', 'fbcdn.net', 'twimg.com', 'googlevideo.com', 'rfweb2apk.rfdevv.com'];

function allowed(value) {
  try {
    const u = new URL(value);
    return u.protocol === 'https:' && !u.username && !u.password && HOSTS.some((h) => u.hostname === h || u.hostname.endsWith('.' + h));
  } catch (_) {
    return false;
  }
}

export default async (request) => {
  const params = new URL(request.url).searchParams;
  const original = params.get('url') || '';
  const cleanName = (params.get('name') || 'media.mp4').replace(/[^\w.-]/g, '_').replace(/^\.+/, '').slice(0, 60) || 'media.mp4';
  if (!allowed(original)) return new Response('Forbidden', { status: 403 });
  try {
    let target = original;
    let res;
    // redirect diikuti manual supaya setiap tujuan tetap dicek
    for (let i = 0; i < 4; i++) {
      res = await fetch(target, { redirect: 'manual' });
      const next = res.headers.get('location');
      if (res.status < 300 || res.status >= 400 || !next) break;
      target = new URL(next, target).href;
      if (!allowed(target)) throw new Error('blocked redirect');
    }
    const type = res.headers.get('content-type') || '';
    if (!res.ok || !/^(video|audio|image)\/|octet-stream|vnd\.android\.package-archive|application\/zip/i.test(type)) throw new Error('not media');
    const headers = {
      'Content-Type': type,
      'Content-Disposition': `attachment; filename="${cleanName}"`,
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    };
    const length = res.headers.get('content-length');
    if (length) headers['Content-Length'] = length;
    return new Response(res.body, { headers });
  } catch (_) {
    // ditolak CDN: buka file aslinya seperti link biasa
    return Response.redirect(original, 302);
  }
};

export const config = { path: '/media' };
