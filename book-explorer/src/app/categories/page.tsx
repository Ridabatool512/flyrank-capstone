import PageHeader from "@/components/PageHeader";

const categories = [
  "Fiction",
  "Science",
  "Technology",
  "Business",
  "History",
  "Biography",
  "Fantasy",
  "Self-Help",
];

export default function CategoriesPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        icon="🗂️"
        title="Book Categories"
        description="Browse books by category. Interactive filtering and search will be added in a future phase."
      />

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <div
            key={category}
            className="rounded-xl border border-border bg-card p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <h2 className="text-lg font-semibold">{category}</h2>
          </div>
        ))}
      </section>
    </main>
  );
}