// lib/api.js
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export async function api(path, opts = {}) {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  const headers = opts.headers || {};
  if (token) headers["Authorization"] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { ...opts, headers });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    const err = new Error(text || `Request failed: ${res.status}`);
    err.status = res.status;
    throw err;
  }
  // try parse json, but return empty when 204
  if (res.status === 204) return null;
  return res.json();
}
