"use client";

import { useEffect } from "react";
import { knowledge } from "@/data/knowledge";
import { markViewed } from "@/lib/knowledgeViewed";

export default function KnowledgeArticle({ params }: { params: { id: string } }) {
  const id = Number(params.id);
  const article = knowledge.find(k => k.id === id);

  useEffect(() => {
    if (!Number.isNaN(id)) markViewed(id);
  }, [id]);

  if (!article) return <div>Статья не найдена</div>;

  return (
    <article className="max-w-3xl space-y-6">
      <h1 className="text-3xl">{article.title}</h1>
      <p className="text-neutral-400">{article.description}</p>

      <div className="whitespace-pre-line text-neutral-200">{article.content}</div>
    </article>
  );
}
