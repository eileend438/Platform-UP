import Link from "next/link";

const items = [
  { href: "/", label: "Новости" },
  { href: "/schedule", label: "Расписание" },
  { href: "/knowledge", label: "База знаний" },
  { href: "/records", label: "Записи" },
  { href: "/favorites", label: "Избранное" },
  { href: "/notes", label: "Личные заметки" }
];

export default function Sidebar() {
  return (
    <aside className="w-64 border-r border-neutral-800 p-6">
      <div className="text-xl font-semibold mb-10">Sabrina</div>
      <nav className="space-y-4">
        {items.map(i => (
          <Link key={i.href} href={i.href} className="block text-neutral-300 hover:text-white">
            {i.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}