// Terjadwal sekali sehari pukul 00.00 WIB (17.00 UTC): hapus subdomain buatan publik yang mati 7 hari berturut-turut.
// Hanya record dengan comment "zh:..." yang disentuh; record buatanmu sendiri aman.
const dns = require('dns').promises;
const net = require('net');
const http = require('http');
const https = require('https');

const MAX_FAILS = 7; // hari gagal berturut-turut
const MIN_AGE = 7;   // hari sejak dibuat
const PORTS = [22, 3000, 5000, 8080, 8443, 25565];

function isPublic(ip) {
  const [a, b] = ip.split('.').map(Number);
  return !(a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168));
}
const web = (lib, ip, host) => new Promise((ok) => {
  const req = lib.request({ host: ip, path: '/', method: 'GET', headers: { Host: host }, servername: host, rejectUnauthorized: false, timeout: 3000 },
    (res) => { res.destroy(); ok(res.statusCode < 500 && res.statusCode !== 404); });
  req.on('timeout', () => req.destroy());
  req.on('error', () => ok(false));
  req.on('close', () => ok(false));
  req.end();
});
const port = (ip, p) => new Promise((ok) => {
  const s = net.connect({ host: ip, port: p });
  s.setTimeout(3000, () => { s.destroy(); ok(false); });
  s.on('connect', () => { s.destroy(); ok(true); });
  s.on('error', () => ok(false));
});

async function alive(record) {
  let ips;
  try { ips = record.type === 'A' ? [record.content] : await dns.resolve4(record.content); } catch (_) { return false; }
  const ip = ips.find(isPublic);
  if (!ip) return false;
  const results = await Promise.all([web(http, ip, record.name), web(https, ip, record.name), ...PORTS.map((p) => port(ip, p))]);
  return results.includes(true);
}

exports.alive = alive;
exports.handler = async function () {
  const { CF_ZONE_ID: zone, CF_API_TOKEN: token } = process.env;
  if (!zone || !token) return { statusCode: 503 };
  const began = Date.now();
  const api = `https://api.cloudflare.com/client/v4/zones/${zone}/dns_records`;
  const headers = { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' };
  const call = async (url, options = {}) => (await fetch(url, { headers, signal: AbortSignal.timeout(6000), ...options })).json();

  const records = [];
  for (let page = 1; page <= 2; page++) {
    const data = await call(`${api}?per_page=100&page=${page}&comment.startswith=zh%3A`);
    if (!data.success) return { statusCode: 502 };
    records.push(...data.result);
    if (data.result.length < 100) break;
  }

  const now = new Date();
  const today = new Date(now.getTime() + 7 * 36e5).toISOString().slice(0, 10); // tanggal WIB
  const due = records.map((r) => {
    const m = /^zh:(\d{4}-\d\d-\d\d):([0-9a-f]+)(?::f(\d+):(\d{4}-\d\d-\d\d))?$/.exec(r.comment || '');
    return m && { r, created: m[1], who: m[2], fails: Number(m[3] || 0), checked: m[4] || '' };
  }).filter((x) => x && x.checked !== today && (new Date(today) - new Date(x.created)) / 864e5 >= MIN_AGE)
    .sort((a, b) => a.checked.localeCompare(b.checked));

  let removed = 0;
  for (let i = 0; i < due.length && Date.now() - began < 22000; i += 30) {
    await Promise.all(due.slice(i, i + 30).map(async (x) => {
      const fails = (await alive(x.r)) ? 0 : x.fails + 1;
      if (fails >= MAX_FAILS) {
        const res = await call(`${api}/${x.r.id}`, { method: 'DELETE' });
        if (res.success) { removed++; console.log('hapus', x.r.name); }
      } else {
        await call(`${api}/${x.r.id}`, { method: 'PATCH', body: JSON.stringify({ comment: `zh:${x.created}:${x.who}:f${fails}:${today}` }) });
      }
    }));
  }
  console.log(`cek ${due.length}, hapus ${removed}`);
  return { statusCode: 200 };
};
