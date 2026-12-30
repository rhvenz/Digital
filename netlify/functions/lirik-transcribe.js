// Ekstrak & verifikasi lirik, judul lagu, serta kode TypeScript bertema dari potongan audio menggunakan Gemini API.
const DEFAULT_MODEL = 'gemini-helium';
const FALLBACK_MODEL = 'gemini-3.5-flash-lite';

async function callGemini(apiKey, model, body, timeoutMs) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(timeoutMs)
  });
  const data = await res.json().catch(() => ({}));
  return { res, data };
}

exports.handler = async function (event) {
  const reply = (statusCode, body) => ({
    statusCode,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    body: JSON.stringify(body)
  });

  if (event.httpMethod !== 'POST') {
    return reply(405, { success: false, message: 'Gunakan metode POST.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return reply(503, {
      success: false,
      message: 'GEMINI_API_KEY belum diset di environment Netlify.'
    });
  }

  let payload;
  try {
    payload = JSON.parse(event.body || '{}');
  } catch (_) {
    return reply(400, { success: false, message: 'Body JSON tidak valid.' });
  }

  const { audioBase64 = '', mimeType = 'audio/wav', duration = 20, themePrompt = '', songName = '' } = payload;
  if (!audioBase64 || typeof audioBase64 !== 'string') {
    return reply(400, { success: false, message: 'Data audio kosong.' });
  }
  if (audioBase64.length > 5_200_000) {
    return reply(413, { success: false, message: 'Potongan audio terlalu besar. Pilih durasi 15–20 detik.' });
  }
  const safeDur = Math.max(1, Math.min(60, Number(duration) || 20));
  const safeTheme = String(themePrompt || '').trim().slice(0, 200);
  const safeSong = String(songName || '').trim().slice(0, 120);
  const primaryModel = (process.env.GEMINI_MODEL || DEFAULT_MODEL).trim() || DEFAULT_MODEL;

  const prompt = [
    `Evaluasi & transkripsikan lirik lagu yang BENAR-BENAR dinyanyikan pada potongan audio berdurasi ${safeDur.toFixed(1)} detik ini.`,
    safeSong ? `Nama file sumber: "${safeSong}".` : '',
    safeTheme ? `Prompt tema visual/kode dari user: "${safeTheme}". Sesuaikan nama fungsi, variabel, komentar, dan nuansa kode dengan tema tersebut.` : '',
    'Aturan wajib:',
    '- Dengar kata demi kata dengan teliti. Jangan mengarang atau menebak kata yang tidak terdengar.',
    '- Verifikasi ulang setiap baris agar sesuai vokal asli (bahasa Indonesia, Inggris, Jawa, Jepang, Korea, dll). Jangan terjemahkan.',
    '- Pertahankan kata berulang apa adanya jika memang dinyanyikan berulang (mis. "Tokyo, Tokyo, Tokyo").',
    '- Bagi per frasa pendek 3-7 kata per baris sesuai ritme vokal.',
    `- Isi t0 dan t1 (detik relatif 0.0 sampai ${safeDur.toFixed(1)}) tepat saat vokal baris tersebut terdengar.`,
    '- Isi field "code" dengan 1 baris TypeScript/JS yang BERVARIASI antar baris (JANGAN mengulang pola sama terus). Contoh: i.wokeUp("..."); mood.set("..."); const vibe = "..."; lyric.emit("..."); everybody.sing("..."); return play("...");',
    '- Isi "songTitle" dengan perkiraan judul lagu singkat bila dikenali, atau string kosong "" bila tidak yakin.',
    '- Isi "verified" = true hanya jika lirik sudah dicek ulang terhadap audio.',
    '- Jika bagian ini murni instrumental tanpa vokal, kembalikan lines: [].'
  ].filter(Boolean).join('\n');

  const body = {
    contents: [{
      role: 'user',
      parts: [
        { inline_data: { mime_type: mimeType, data: audioBase64 } },
        { text: prompt }
      ]
    }],
    generationConfig: {
      temperature: 0.0,
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          songTitle: { type: 'STRING' },
          verified: { type: 'BOOLEAN' },
          lines: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                t0: { type: 'NUMBER' },
                t1: { type: 'NUMBER' },
                text: { type: 'STRING' },
                code: { type: 'STRING' }
              },
              required: ['t0', 't1', 'text', 'code']
            }
          }
        },
        required: ['lines']
      }
    }
  };

  try {
    let usedModel = primaryModel;
    let res, data, timedOut = false;
    try {
      ({ res, data } = await callGemini(apiKey, usedModel, body, 12000));
    } catch (e) {
      timedOut = true;
      res = { ok: false, status: 504 };
      data = { error: { message: e.name === 'TimeoutError' ? 'Timeout model utama.' : e.message } };
    }
    const firstErr = (data && data.error && data.error.message) || '';
    const shouldFallback = timedOut || res.status === 404 || res.status === 429 || res.status === 503 || (res.status === 400 && /model/i.test(firstErr)) || /no longer available|not found|not supported/i.test(firstErr);
    if (!res.ok && shouldFallback && usedModel !== FALLBACK_MODEL) {
      usedModel = FALLBACK_MODEL;
      ({ res, data } = await callGemini(apiKey, usedModel, body, 14000));
    }
    if (!res.ok) {
      const errMsg = (data && data.error && data.error.message) || 'Gagal menghubungi Gemini API.';
      return reply(res.status, { success: false, message: errMsg });
    }
    const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '{}';
    const parsed = JSON.parse(rawText);
    const lines = Array.isArray(parsed.lines) ? parsed.lines
      .filter((l) => l && typeof l.text === 'string' && l.text.trim())
      .map((l) => {
        const t0 = Math.max(0, Math.min(safeDur - 0.3, Number(l.t0) || 0));
        const t1 = Math.max(t0 + 0.35, Math.min(safeDur, Number(l.t1) || t0 + 1.5));
        const text = l.text.trim();
        const code = (typeof l.code === 'string' && l.code.trim()) ? l.code.trim() : `lyric.emit("${text.replace(/"/g, '\\"')}");`;
        return { t0, t1, text, code };
      }) : [];

    return reply(200, {
      success: true,
      model: usedModel,
      songTitle: typeof parsed.songTitle === 'string' ? parsed.songTitle.trim() : '',
      verified: Boolean(parsed.verified),
      lines
    });
  } catch (err) {
    return reply(504, {
      success: false,
      message: err.name === 'TimeoutError' ? 'Transkripsi terlalu lama. Coba potongan 15 detik.' : 'Gagal memproses audio di server.'
    });
  }
};
