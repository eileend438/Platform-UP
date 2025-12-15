import { news } from "../data/news";

export default function NewsPage() {
  return (
    <div className="space-y-8">
      {news.map(n => (
        <div key={n.id} className="border border-neutral-800 p-8">
          <div className="text-sm text-neutral-500 mb-2">{n.date}</div>
          <h1 className="text-display mb-4">{n.title}</h1>
          <p className="text-neutral-300">{n.content}</p>
        </div>
      ))}
    </div>
  );
}