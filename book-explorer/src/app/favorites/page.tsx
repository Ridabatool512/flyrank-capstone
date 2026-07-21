import PageHeader from "@/components/PageHeader";

export default function FavoritesPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        icon="❤️"
        title="Favorites"
        description="Keep all your favorite books in one place."
      />

      <div className="rounded-xl border p-8 text-center">
        <p className="text-lg text-gray-600">
          You haven't saved any favorite books yet.
        </p>
      </div>
    </main>
  );
}