/**
 * Vercel Serverless Function: Live Duplex 1 セッション発行（v4.0.3-next）
 *
 * エンドポイント: POST /api/live-next
 *
 * 新API版ページ（sakura-next.html / metan-next.html）の Live Duplex 1 用。
 * サーバーが Vercel 環境変数のキーで Live Interactions API の
 * interaction を作成し、interaction 専用の短命 auth_token を発行して
 * { interactionId, authToken } だけをブラウザへ返す。生キーは渡さない。
 * ブラウザは auth_token で Google へ直接 WebSocket 接続する。
 *
 * 既存の /api/token（旧API・Live 1 GA の BidiGenerateContent 用）とは別物。
 * 既存ページ・既存APIは変更しない。
 *
 * 入力検証:
 * - ログイン必須（_auth.js のセッションCookie）。Origin は token.js と同じ方式。
 * - model は gemini-live-duplex-1 のみ許可。
 * - voice は英字のみ・32文字以内（プリビルト音声名）。
 * - systemInstruction は文字列・8000文字以内。
 * キー・auth_token はログに出さない。
 */

const auth = require('./_auth');

const ALLOWED_MODELS = ['gemini-live-duplex-1'];
const MAX_SYSTEM_INSTRUCTION = 8000;

function isAllowedOrigin(origin) {
  if (!origin) return false;
  if (origin === 'https://app-aivoiceappvercel.vercel.app') return true;
  if (/^https:\/\/[A-Za-z0-9-]+\.vercel\.app$/.test(origin)) return true;
  if (/^http:\/\/localhost(:\d+)?$/.test(origin)) return true;
  if (/^http:\/\/127\.0\.0\.1(:\d+)?$/.test(origin)) return true;
  return false;
}

function getServerKey() {
  return (
    process.env.GEMINI_LIVE_API_KEY ||
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_LIVE_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    ''
  ).trim();
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch (e) { return null; }
  }
  return req.body;
}

async function handler(req, res) {
  const origin = req.headers && req.headers.origin;
  const allowed = isAllowedOrigin(origin);
  if (allowed) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  if (req.method === 'OPTIONS') {
    res.status(allowed ? 204 : 403).end();
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ success: false, error: 'Method Not Allowed（POSTのみ）' });
    return;
  }
  if (!allowed) {
    res.status(403).json({ success: false, error: 'このオリジンからはセッションを発行できません。' });
    return;
  }
  if (!auth.isAuthenticated(req)) {
    res.status(401).json({ success: false, code: 'AUTH_REQUIRED', error: 'ログインが必要です。' });
    return;
  }

  const body = parseBody(req);
  if (!body || typeof body !== 'object') {
    res.status(400).json({ success: false, error: 'リクエスト形式が不正です。' });
    return;
  }
  const model = body.model;
  if (ALLOWED_MODELS.indexOf(model) === -1) {
    res.status(400).json({ success: false, error: '対応していないモデルです。' });
    return;
  }
  const voice = body.voice;
  if (typeof voice !== 'string' || !/^[A-Za-z]{1,32}$/.test(voice)) {
    res.status(400).json({ success: false, error: '声の指定が不正です。' });
    return;
  }
  const systemInstruction = body.systemInstruction;
  if (typeof systemInstruction !== 'string' || systemInstruction.length === 0 ||
      systemInstruction.length > MAX_SYSTEM_INSTRUCTION) {
    res.status(400).json({ success: false, error: 'システム指示が不正です。' });
    return;
  }

  const apiKey = getServerKey();
  if (!apiKey) {
    res.status(500).json({
      success: false,
      error: 'サーバーに Gemini キーが設定されていません（Vercel環境変数 GEMINI_LIVE_API_KEY / GEMINI_API_KEY）。'
    });
    return;
  }

  try {
    const createRes = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST',
      headers: {
        'x-goog-api-key': apiKey,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        store: false,
        system_instruction: systemInstruction,
        generation_config: {
          thinking_level: 'low',
          speech_config: [{ voice, language: 'ja-JP' }],
          audio_config: { input_stream: 'audio/pcm;rate=16000', vad_mode: 'auto' }
        }
      }),
      signal: AbortSignal.timeout(9000)
    });
    const created = await createRes.json().catch(() => ({}));
    if (!createRes.ok || !created.id) {
      const gErr = (created && created.error) || {};
      const detail = [gErr.status, gErr.message].filter(Boolean).join(': ');
      res.status(502).json({
        success: false,
        error: `Duplex セッション作成に失敗しました（HTTP ${createRes.status}）。${detail ? ` 詳細: ${detail}` : ''}`,
        upstreamCode: gErr.code || null,
        upstreamStatus: gErr.status || null,
        upstreamMessage: gErr.message || null
      });
      return;
    }

    const tokenRes = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/interactions/${encodeURIComponent(created.id)}/auth_tokens`,
      {
        method: 'POST',
        headers: {
          'x-goog-api-key': apiKey,
          'Content-Type': 'application/json'
        },
        body: '{}',
        signal: AbortSignal.timeout(9000)
      }
    );
    const tokenData = await tokenRes.json().catch(() => ({}));
    if (!tokenRes.ok || !tokenData.auth_token) {
      const gErr = (tokenData && tokenData.error) || {};
      const detail = [gErr.status, gErr.message].filter(Boolean).join(': ');
      res.status(502).json({
        success: false,
        error: `Duplex トークン発行に失敗しました（HTTP ${tokenRes.status}）。${detail ? ` 詳細: ${detail}` : ''}`,
        upstreamCode: gErr.code || null,
        upstreamStatus: gErr.status || null,
        upstreamMessage: gErr.message || null
      });
      return;
    }

    res.status(200).json({
      success: true,
      interactionId: created.id,
      authToken: tokenData.auth_token
    });
  } catch (error) {
    res.status(502).json({
      success: false,
      error: 'Duplex セッション発行サーバーに接続できませんでした。しばらく待って再試行してください。'
    });
  }
}

module.exports = handler;
module.exports.default = handler;
