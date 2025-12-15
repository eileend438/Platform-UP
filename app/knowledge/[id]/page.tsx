"use client";

import { useEffect, useState } from "react";
import { knowledge } from "@/data/knowledge";
import { markViewed } from "@/lib/knowledgeViewed";
import { getFavoriteIds, toggleFavorite } from "@/lib/favorites";

export default function KnowledgeArticle({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  const article = knowledge.find(k => k.id === id);

  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    if (!Number.isNaN(id)) {
       markViewed(id);
       const favorites = getFavoriteIds("knowledge");
       setIsFav(favorites.includes(id));
     }
   }, [id]);

  if (!article) return <div>Статья не найдена</div>;

  const handleToggle = () => {
      const updated = toggleFavorite("knowledge", id);
      setIsFav(updated.knowledge.includes(id));
    };

  return (
      <article className="max-w-3xl space-y-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-3xl">{article.title}</h1>
            <p className="text-neutral-400">{article.description}</p>
          </div>
          <button
            onClick={handleToggle}
            className="mt-1 text-yellow-400 text-xl"
          >
            {isFav ? "★" : "☆"}
          </button>
        </div>

      <div className="whitespace-pre-line text-neutral-200">{article.content}</div>
    </article>
  );
}
