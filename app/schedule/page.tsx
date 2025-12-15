import { schedule } from "../../data/schedule";

export default function SchedulePage() {
  return (
    <div className="space-y-6">
      {schedule.map(s => (
        <div key={s.id} className="border border-neutral-800 p-6">
          <h2 className="text-xl mb-2">{s.title}</h2>
          <p className="text-neutral-400 mb-2">{s.description}</p>
          <div className="text-sm text-neutral-500">
            {s.datetime} · {s.status}
          </div>
        </div>
      ))}
    </div>
  );
}