import { demoFetch } from '../demo/demoApi';

const TOKEN_KEY = 'crql.token';
// The API is on Render's free plan: after 15 idle minutes it sleeps, and the next request waits while it
// boots (15-50 s). Wait long enough for that instead of failing, and tell the player what's happening.
const TIMEOUT_MS = 60_000;
const SLOW_MS = 4_000; // a request this slow is most likely waiting for the server to wake

export const API_URL = (import.meta.env.VITE_API_URL ?? '').replace(/\/$/, '');
export const DEMO = import.meta.env.VITE_DEMO === 'true' || !API_URL;

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    /** Per-question validation messages from the backend: { questionId: message } */
    public errors?: Record<string, string>,
  ) {
    super(message);
  }
}

export const tokenStore = {
  get: (): string | null => {
    try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
  },
  set: (t: string) => { try { localStorage.setItem(TOKEN_KEY, t); } catch { /* private mode */ } },
  clear: () => { try { localStorage.removeItem(TOKEN_KEY); } catch { /* private mode */ } },
};

// How many requests have been waiting longer than SLOW_MS. Read with useSyncExternalStore (ServerWaking).
let slowCount = 0;
const slowListeners = new Set<() => void>();
const setSlow = (delta: number) => { slowCount += delta; slowListeners.forEach((l) => l()); };
export const serverWaking = {
  subscribe: (l: () => void) => { slowListeners.add(l); return () => { slowListeners.delete(l); }; },
  get: () => slowCount > 0,
};

/** Start the API booting as soon as the page opens (e.g. while someone types their email), not on the first click. */
export function wakeServer() {
  if (!DEMO) fetch(`${API_URL}/health`).catch(() => { /* only a nudge */ });
}

/** Fired when the server says the session is no longer valid. AuthProvider listens. */
export const SESSION_EXPIRED = 'crql:session-expired';

function detailOf(body: unknown, status: number): string {
  if (body && typeof body === 'object' && 'detail' in body) {
    const d = (body as { detail: unknown }).detail;
    if (typeof d === 'string') return d;
    if (Array.isArray(d) && d[0]?.msg) return String(d[0].msg).replace(/^Value error, /, '');
  }
  if (status >= 500) return 'The server had a problem. Try again in a moment.';
  return 'Something went wrong.';
}

export async function api<T>(path: string, init: { method?: string; body?: unknown } = {}): Promise<T> {
  const method = init.method ?? 'GET';
  const token = tokenStore.get();
  const headers: Record<string, string> = { Accept: 'application/json' };
  if (init.body !== undefined) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;

  let res: Response;
  if (DEMO) {
    res = await demoFetch(path, { method, body: init.body, token });
  } else {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
    let wasSlow = false;
    const slowTimer = setTimeout(() => { wasSlow = true; setSlow(1); }, SLOW_MS);
    try {
      res = await fetch(API_URL + path, {
        method,
        headers,
        body: init.body === undefined ? undefined : JSON.stringify(init.body),
        signal: ctrl.signal,
      });
    } catch (e) {
      throw new ApiError(
        (e as Error).name === 'AbortError' ? 'The server took too long to answer.' : 'No connection. Check your internet and try again.',
        0,
      );
    } finally {
      clearTimeout(timer);
      clearTimeout(slowTimer);
      if (wasSlow) setSlow(-1);
    }
  }

  const body = res.status === 204 ? null : await res.json().catch(() => null);
  if (!res.ok) {
    if (res.status === 401 && token) {
      tokenStore.clear();
      window.dispatchEvent(new Event(SESSION_EXPIRED));
    }
    const errors = body && typeof body === 'object' && 'errors' in body ? (body as { errors: Record<string, string> }).errors : undefined;
    throw new ApiError(detailOf(body, res.status), res.status, errors);
  }
  return body as T;
}
