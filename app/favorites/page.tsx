"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getFavoriteIds, toggleFavorite } from "@/lib/favorites";
import { knowledge } from "@/data/knowledge";

type Tab = "all" | "news" | "knowledge" | "record";

export default function FavoritesPage() {
  const [tab, setTab] = useState<Tab>("all");
  const [favKnowledgeIds, setFavKnowledgeIds] = useState<number[]>([]);

  useEffect(() => {
    setFavKnowledgeIds(getFavoriteIds("knowledge"));
    // позже сюда же добавим news и records
  }, []);

  const handleToggleKnowledge = (id: number) => {
      const updated = toggleFavorite("knowledge", id);
      setFavKnowledgeIds(updated.knowledge);
    };

  const favKnowledge = useMemo(
    () => knowledge.filter(k => favKnowledgeIds.includes(k.id)),
    [favKnowledgeIds]
  );

  const hasAny =
    favKnowledge.length > 0; // пока учитываем только базу знаний

  return (
    <div>
      <div className="flex gap-4 mb-8 text-neutral-400">
        <button
          className={tab === "all" ? "text-white" : ""}
          onClick={() => setTab("all")}
        >
          Все
        </button>
        <button
          className={tab === "news" ? "text-white" : ""}
          onClick={() => setTab("news")}
        >
          Новости
        </button>
        <button
          className={tab === "knowledge" ? "text-white" : ""}
          onClick={() => setTab("knowledge")}
        >
          База знаний
        </button>
        <button
          className={tab === "record" ? "text-white" : ""}
          onClick={() => setTab("record")}
        >
          Записи
        </button>
      </div>

      {!hasAny && (
        <div className="text-neutral-500">
          Сохранённых материалов нет.
        </div>
      )}

      {(tab === "all" || tab === "knowledge") && favKnowledge.length > 0 && (
        <div className="space-y-4 mt-4">
          {favKnowledge.map(k => {
            const isFav = favKnowledgeIds.includes(k.id);

            return (
            <Link key={k.id} href={`/knowledge/${k.id}`} className="block">
              <div className="border border-neutral-800 p-6 hover:bg-neutral-900 transition">
                <div>
                    <h3 className="text-lg">{k.title}</h3>
                    <p className="text-neutral-400">{k.description}</p>
                </div>
                <button
                    onClick={e => {
                      e.preventDefault();      // не переходить по ссылке
                      handleToggleKnowledge(k.id);
                    }}
                    className="text-yellow-400 text-xl"
                  >
                    {isFav ? "★" : "☆"}
                  </button>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
