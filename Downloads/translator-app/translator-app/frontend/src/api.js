const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

export async function listWords(q="") {
  const url = q ? `${API_BASE}/words?q=${encodeURIComponent(q)}` : `${API_BASE}/words`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

export async function getWord(id) {
  const res = await fetch(`${API_BASE}/words/${id}`);
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

export async function createWord(data) {
  const res = await fetch(`${API_BASE}/words`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

export async function updateWord(id, data) {
  const res = await fetch(`${API_BASE}/words/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

export async function deleteWord(id) {
  const res = await fetch(`${API_BASE}/words/${id}`, { method: "DELETE" });
  if (!res.ok && res.status !== 204) throw new Error(`Error ${res.status}`);
  return true;
}

export async function translate(text, from="") {
  const url = new URL(`${API_BASE}/translate`);
  url.searchParams.set("text", text);
  if (from) url.searchParams.set("from", from);
  const res = await fetch(url);
  if (!res.ok) return null;
  return res.json();
}
