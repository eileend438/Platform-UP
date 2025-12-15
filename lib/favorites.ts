export type FavoriteType = "news" | "knowledge" | "record";

export type FavoritesState = {
  news: number[];
  knowledge: number[];
  record: number[];
};

export const DEFAULT_FAVORITES: FavoritesState = {
  news: [],
  knowledge: [],
  record: [],
};
const KEY = "favorites";

function loadFavorites(): FavoritesState {
  if (typeof window === "undefined") return DEFAULT_FAVORITES;
  const raw = localStorage.getItem(KEY);
  if (!raw) return DEFAULT_FAVORITES;
  try {
    return { ...DEFAULT_FAVORITES, ...JSON.parse(raw) } as FavoritesState;
  } catch {
    return DEFAULT_FAVORITES;
  }
}

function saveFavorites(state: FavoritesState) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function getFavoriteIds(type: FavoriteType): number[] {
  const state = loadFavorites();
  return state[type];
}

export function toggleFavorite(type: FavoriteType, id: number) {
  const state = loadFavorites();
  const list = state[type];
  const exists = list.includes(id);
  const next = exists ? list.filter(x => x !== id) : [...list, id];
  const updated: FavoritesState = { ...state, [type]: next };
  saveFavorites(updated);
  return updated;
}
