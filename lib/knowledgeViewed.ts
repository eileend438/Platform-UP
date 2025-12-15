const KEY = "knowledge_viewed_ids";

export function getViewedIds(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(n => typeof n === "number") : [];
  } catch {
    return [];
  }
}

export function isViewed(id: number): boolean {
  return getViewedIds().includes(id);
}

export function markViewed(id: number) {
  if (typeof window === "undefined") return;
  const current = new Set(getViewedIds());
  current.add(id);
  localStorage.setItem(KEY, JSON.stringify(Array.from(current)));
}
