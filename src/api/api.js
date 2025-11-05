// src/api/api.js
const API_BASE = "http://localhost:5000/api";

async function apiRequest(path, method = "GET", body, auth = false) {
  const headers = { "Content-Type": "application/json" };
  if (auth) {
    const t = localStorage.getItem("token");
    if (t) headers["Authorization"] = `Bearer ${t}`;
  }
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "API error");
  return data;
}

export const api = {
  // auth
  register: (user) => apiRequest("/auth/register", "POST", user),
  login: (user) => apiRequest("/auth/login", "POST", user),

  // events
  myEvents: () => apiRequest("/events", "GET", null, true),
  createEvent: (payload) => apiRequest("/events", "POST", payload, true),
  updateEvent: (id, payload) => apiRequest(`/events/${id}`, "PUT", payload, true),
  deleteEvent: (id) => apiRequest(`/events/${id}`, "DELETE", null, true),

  // swap / marketplace
  swappable: () => apiRequest("/swappable-slots", "GET", null, true),
  createSwap: (payload) => apiRequest("/swap-request", "POST", payload, true),

  // ✅ requests page
  requests: () => apiRequest("/requests", "GET", null, true),
  respondSwap: (id, accept) =>
    apiRequest(`/swap-response/${id}`, "POST", { accept }, true),
};
