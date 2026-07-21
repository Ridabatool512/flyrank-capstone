import PageHeader from "@/components/PageHeader";

export default function BooksPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        icon="📚"
        title="Browse Books"
        description="Discover books from around the world. Search functionality will be added in the next phase."
      />

      <div className="rounded-xl border p-8 text-center">
        <p className="text-lg text-gray-600">
          🚧 Book search and book cards will be available soon.
        </p>
      </div>
    </main>
  );
}