import { records } from "../../data/records";

export default function RecordsPage() {
  return (
    <div className="grid grid-cols-2 gap-6">
      {records.map(r => (
        <div key={r.id} className="border border-neutral-800 p-6">
          <h3 className="text-lg mb-2">{r.title}</h3>
          <p className="text-neutral-400 mb-4">{r.description}</p>
          <div className="text-sm text-neutral-500">
            {r.speaker} · {r.views} просмотров
          </div>
        </div>
      ))}
    </div>
  );
}