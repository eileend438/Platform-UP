"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { knowledge } from "../../data/knowledge";
import { getViewedIds } from "@/lib/knowledgeViewed";
import { getFavoriteIds, toggleFavorite, FavoriteType } from "@/lib/favorites";


function normalize(text: string) {
  return text.toLowerCase().replace(/\s+/g, " ").trim();
}

function highlight(text: string, query: string): React.ReactNode {
  const q = normalize(query);
  if (!q) return text;

  const words = q.split(" ").filter(Boolean);
  if (!words.length) return text;

  const parts = text.split(/(\s+)/);

    return parts.map((part, i) => {
      const lower = part.toLowerCase();
      const match = words.some(w => w && lower.includes(w));
      if (match && part.trim()) {
        return (
          <mark key={i} className="bg-yellow-500/30 text-yellow-200">
            {part}
          </mark>
        );
      }
      return <span key={i}>{part}</span>;
    });
  }

export default function KnowledgePage() {
  const [query, setQuery] = useState("");
  const [viewed, setViewed] = useState<number[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);

  const syncViewed = () => {
    setViewed(getViewedIds());
  };

  useEffect(() => {
    syncViewed();

    const syncFavorites = () => {
        setFavorites(getFavoriteIds("knowledge"));
      };

      syncFavorites();

    const onVisibility = () => {
      if (document.visibilityState === "visible") {
        syncViewed();
        syncFavorites();
      }
    };

    window.addEventListener("focus", syncViewed);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      window.removeEventListener("focus", syncViewed);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const handleToggle = (id: number) => {
      const updated = toggleFavorite("knowledge", id);
      setFavorites(updated.knowledge);
    };

  const filtered = useMemo(() => {
    const q = normalize(query);
    if (!q) return knowledge;

    const words = q.split(" ").filter(Boolean);

    return knowledge.filter(k => {
      const haystack = normalize(`${k.title} ${k.description} ${k.content}`);
      return words.every(word => haystack.includes(word));
    });
  }, [query]);

  return (
    <div>
      <input
        placeholder="Поиск"
        value={query}
        onChange={e => setQuery(e.target.value)}
        className="mb-8 w-full bg-neutral-900 border border-neutral-800 p-3"
      />

      <div className="space-y-4">
        {filtered.map(k => {
          const isDone = viewed.includes(k.id);
          const isFav = favorites.includes(k.id);

          return (
            <Link key={k.id} href={`/knowledge/${k.id}`} className="block">
              <div className="border border-neutral-800 p-6 flex justify-between hover:bg-neutral-900 transition">
                <div>
                  <h3 className="text-lg">
                  {highlight(k.title, query)}
                  </h3>
                  <p className="text-neutral-400">{highlight(k.description, query)} </p>
                  <p className="mt-2 text-neutral-500 line-clamp-2"> {highlight(k.content, query)} </p>
                </div>
                <div className="flex flex-col items-end gap-2 text-sm text-neutral-500">
                  <div>{isDone ? "Просмотрено" : "Не просмотрено"}</div>
                  <button
                    onClick={e => {
                      e.preventDefault();
                      handleToggle(k.id);
                    }}
                    className="text-yellow-400"
                  >
                    {isFav ? "★" : "☆"}
                  </button>
                </div>
               </div>
            </Link>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-neutral-500 border border-neutral-800 p-6">
            Ничего не найдено
          </div>
        )}
      </div>
    </div>
  );
}

