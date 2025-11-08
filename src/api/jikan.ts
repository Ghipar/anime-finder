// src/api/jikan.ts
export type SearchParams = { q: string; page?: number };

export async function fetchAnimeSearch({ q, page = 1 }: SearchParams, signal?: AbortSignal) {
  const url = `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(q)}&page=${page}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Network response not ok');
  return res.json(); // Jikan returns data + pagination meta
}

export async function fetchAnimeById(id: string, signal?: AbortSignal) {
  const url = `https://api.jikan.moe/v4/anime/${id}`;
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error('Network response not ok');
  return res.json();
}
