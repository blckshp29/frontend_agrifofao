export const API_ORIGIN = "https://zaiden-trollopy-unmanually.ngrok-free.dev";
export const API_PREFIX = "/api/v1";
const AUTH_TOKEN_KEY = "farmtrack_access_token";
const LEGACY_AUTH_TOKEN_KEY = "token";
export const BASE_URL = `${API_ORIGIN}${API_PREFIX}`;

export function setAuthToken(token: string | null) {
  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    localStorage.setItem(LEGACY_AUTH_TOKEN_KEY, token);
  } else {
    localStorage.removeItem(AUTH_TOKEN_KEY);
    localStorage.removeItem(LEGACY_AUTH_TOKEN_KEY);
  }
}

export function getAuthToken() {
  return (
    localStorage.getItem(AUTH_TOKEN_KEY) ||
    localStorage.getItem(LEGACY_AUTH_TOKEN_KEY)
  );
}

const DEFAULT_HEADERS: HeadersInit = {
  "Content-Type": "application/json",
  "ngrok-skip-browser-warning": "true",
};

export async function apiFetch(
  path: string,
  init: RequestInit = {}
): Promise<Response> {
  const normalizedPath = path.replace(/^\/+/, "");
  const normalizedBase = BASE_URL.replace(/\/+$/, "");
  const token = getAuthToken();

  return fetch(`${normalizedBase}/${normalizedPath}`, {
    ...init,
    headers: {
      ...DEFAULT_HEADERS,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers || {}),
    },
  });
}
