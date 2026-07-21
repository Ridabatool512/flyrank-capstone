import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/books", label: "Books" },
  { href: "/categories", label: "Categories" },
  { href: "/favorites", label: "Favorites" },
  { href: "/about", label: "About" },
  { href: "/settings", label: "Settings" },
  { href: "/health", label: "Health" },
];

export default function Navbar() {
  return (
    <nav className="border-b bg-slate-900 text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-bold">📚 Book Explorer</h1>

        <div className="flex flex-wrap gap-3 text-sm md:text-base">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 transition hover:bg-slate-700"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}