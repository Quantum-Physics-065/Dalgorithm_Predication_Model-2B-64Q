const API_BASE = import.meta.env.VITE_API_URL || 'https://dalgorithmbackend.vercel.app/api';

export function getToken() {
  return localStorage.getItem('rasoi_token');
}

export function setToken(token) {
  if (token) localStorage.setItem('rasoi_token', token);
  else localStorage.removeItem('rasoi_token');
}

export async function apiFetch(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed (${res.status})`);
  }
  return data;
}
