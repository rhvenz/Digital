// Membuat record DNS di Cloudflare. Rahasia hanya dibaca dari Environment variables Netlify.
const crypto = require('crypto');

const DOMAIN = process.env.SUB_DOMAIN || 'resumi.web.id';
const RESERVED = ['www', 'mail', 'email', 'smtp', 'imap', 'pop', 'ftp', 'ns', 'ns1', 'ns2', 'admin', 'root', 'api', 'cpanel', 'login', 'secure', 'account', 'verify', 'bank', 'bca', 'bri', 'bni', 'mandiri', 'dana', 'gopay', 'ovo', 'shopeepay', 'paypal', 'google', 'facebook', 'instagram', 'whatsapp'];

const reply = (statusCode, body) => ({ statusCode, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }, body: JSON.stringify(body) });
const fail = (statusCode, message) => reply(statusCode, { success: false, message });
const hash = (v) => crypto.createHash('sha256').update(String(v)).digest();

function validIPv4(ip) {
  const p = ip.split('.');
  if (p.length !== 4 || !p.every((n) => /^(0|[1-9]\d{0,2})$/.test(n) && Number(n) <= 255)) return false;
  const [a, b] = p.map(Number);
  // tolak alamat lokal/privat
  return !(a === 0 || a === 10 || a === 127 || a >= 224 || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168));
}

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') return fail(405, 'Method tidak diizinkan.');
  const { CF_ZONE_ID: zone, CF_API_TOKEN: token, SUB_ACCESS_CODE: code } = process.env;
  if (!zone || !token || !code) return fail(503, 'Fitur belum dikonfigurasi di server.');

  let input;
  try { input = JSON.parse(event.body || '{}') || {}; } catch (_) { return fail(400, 'Request tidak valid.'); }
  if (!crypto.timingSafeEqual(hash(input.code || ''), hash(code))) return fail(401, 'Kode akses salah.');

  const name = String(input.name || '').trim().toLowerCase();
  const type = input.type === 'CNAME' ? 'CNAME' : input.type === 'A' ? 'A' : '';
  const target = String(input.target || '').trim().toLowerCase().replace(/\.$/, '');

  if (!/^[a-z0-9]([a-z0-9-]{1,30}[a-z0-9])$/.test(name)) return fail(400, 'Nama 3-32 karakter: huruf, angka, atau tanda hubung.');
  if (RESERVED.includes(name)) return fail(400, 'Nama itu tidak boleh dipakai.');
  if (!type) return fail(400, 'Pilih tipe A atau CNAME.');
  if (type === 'A' && !validIPv4(target)) return fail(400, 'Masukkan IPv4 publik yang valid.');
  if (type === 'CNAME' && !/^(?=.{4,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,}$/.test(target)) return fail(400, 'Target CNAME harus domain, tanpa https://');

  const full = name + '.' + DOMAIN;
  const api = `https://api.cloudflare.com/client/v4/zones/${zone}/dns_records`;
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  try {
    const found = await (await fetch(`${api}?name=${encodeURIComponent(full)}`, { headers, signal: AbortSignal.timeout(8000) })).json();
    if (!found.success) return fail(502, 'Cloudflare menolak akses. Cek token dan Zone ID.');
    if (found.result.length) return fail(409, 'Subdomain sudah dipakai.');
    const made = await (await fetch(api, {
      method: 'POST', headers, signal: AbortSignal.timeout(8000),
      body: JSON.stringify({ type, name: full, content: target, ttl: 1, proxied: false, comment: 'dibuat via ZhenzHub' })
    })).json();
    if (!made.success) return fail(502, 'Gagal membuat subdomain. Coba lagi.');
    return reply(200, { success: true, domain: full, type, target });
  } catch (_) {
    return fail(504, 'Server DNS tidak merespons. Coba lagi.');
  }
};
