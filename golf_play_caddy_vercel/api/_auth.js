/**
 * ログイン認証の共通ヘルパー（v24.82）
 *
 * - パスワードの平文はコードに書かない。
 *   Vercel 環境変数 LOGIN_PASSWORD_HASH に
 *   SHA-256 ハッシュ（16進64文字・小文字）を設定する。
 * - ログイン成功時は HMAC 署名付きセッションCookie（7日間）を発行する。
 *   署名キーは LOGIN_PASSWORD_HASH 自体（サーバー内でのみ使用）。
 *   ハッシュを差し替えると既存セッションは全て無効になる。
 * - /api/course はこのCookieがないと 401 AUTH_REQUIRED を返す。
 */

import crypto from 'crypto';

export const COOKIE_NAME = 'caddy_session';
const SESSION_MS = 7 * 24 * 60 * 60 * 1000;

export function sha256Hex(value) {
  return crypto.createHash('sha256').update(String(value == null ? '' : value), 'utf8').digest('hex');
}

function safeEqual(a, b) {
  const ba = Buffer.from(String(a || ''), 'utf8');
  const bb = Buffer.from(String(b || ''), 'utf8');
  if (ba.length !== bb.length || ba.length === 0) return false;
  return crypto.timingSafeEqual(ba, bb);
}

function getPasswordHash() {
  // 貼り付け時の改行・空白混入に強くするため、空白類を全て除去する。
  return (process.env.LOGIN_PASSWORD_HASH || '').replace(/\s+/g, '').toLowerCase();
}

export function configState() {
  // 'ok' | 'missing' | 'malformed'（値そのものは返さない）
  const hash = getPasswordHash();
  if (!hash) return 'missing';
  return /^[0-9a-f]{64}$/.test(hash) ? 'ok' : 'malformed';
}

export function isConfigured() {
  return configState() === 'ok';
}

function sign(payloadB64) {
  return crypto.createHmac('sha256', getPasswordHash()).update(payloadB64).digest('base64url');
}

export function createSessionToken() {
  const payload = Buffer.from(JSON.stringify({ exp: Date.now() + SESSION_MS }), 'utf8').toString('base64url');
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return false;
  const dot = token.lastIndexOf('.');
  if (dot <= 0) return false;
  const payload = token.slice(0, dot);
  const sig = token.slice(dot + 1);
  if (!safeEqual(sig, sign(payload))) return false;
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    return typeof data.exp === 'number' && Date.now() < data.exp;
  } catch (e) {
    return false;
  }
}

function parseCookies(req) {
  const out = {};
  const raw = req.headers && req.headers.cookie;
  if (!raw) return out;
  for (const part of String(raw).split(';')) {
    const i = part.indexOf('=');
    if (i > 0) {
      const k = part.slice(0, i).trim();
      try { out[k] = decodeURIComponent(part.slice(i + 1).trim()); } catch (e) { out[k] = part.slice(i + 1).trim(); }
    }
  }
  return out;
}

export function isAuthenticated(req) {
  if (!isConfigured()) return false;
  return verifySessionToken(parseCookies(req)[COOKIE_NAME]);
}

export function sessionCookie(token) {
  return `${COOKIE_NAME}=${encodeURIComponent(token)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${Math.floor(SESSION_MS / 1000)}`;
}

export function clearCookie() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=0`;
}

export function checkCredentials(password) {
  return safeEqual(sha256Hex(password), getPasswordHash());
}
