/**
 * Shared-password gate for the sermons page.
 *
 * The congregation shares one password, set in the SERMONS_PASSWORD env var
 * (server-side only, never exposed to the browser). After a correct password
 * we store a SHA-256 derived token in an httpOnly cookie; middleware checks it.
 * Changing SERMONS_PASSWORD invalidates every existing cookie, which signs everyone out.
 *
 * Uses Web Crypto so it runs in both the edge (middleware) and node (route) runtimes.
 */
export const SERMON_COOKIE = "rc_sermons";
export const SERMON_COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

async function sha256Hex(input: string): Promise<string> {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** Cookie value for the currently configured password, or null if none is configured. */
export async function expectedSermonToken(): Promise<string | null> {
  const password = process.env.SERMONS_PASSWORD;
  if (!password) return null;
  return sha256Hex(`rc-sermons:v1:${password}`);
}

export async function isValidSermonToken(token: string | undefined): Promise<boolean> {
  const expected = await expectedSermonToken();
  // Fail closed: no configured password means nobody gets in.
  if (!expected || !token) return false;
  return safeEqual(token, expected);
}

export async function checkSermonPassword(attempt: string): Promise<boolean> {
  const password = process.env.SERMONS_PASSWORD;
  if (!password || !attempt) return false;
  // Compare digests so the comparison doesn't leak the password length.
  const [a, b] = await Promise.all([sha256Hex(attempt), sha256Hex(password)]);
  return safeEqual(a, b);
}
