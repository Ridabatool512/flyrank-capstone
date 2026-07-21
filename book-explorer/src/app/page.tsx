import Link from "next/link";
import FeatureCard from "@/components/FeatureCard";

export default function Home() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-5xl font-bold tracking-tight">
          📚 Book Explorer
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-600">
          Discover books from around the world, explore categories,
          save your favorites, and build your personal reading collection.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/books"
            className="rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"
          >
            Browse Books
          </Link>

          <Link
            href="/about"
            className="rounded-lg border px-6 py-3 transition hover:bg-gray-100"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <FeatureCard
          title="Browse Books"
          description="Search and explore millions of books."
          href="/books"
          icon="📚"
        />

        <FeatureCard
          title="Categories"
          description="Browse books by different genres."
          href="/categories"
          icon="🗂️"
        />

        <FeatureCard
          title="Favorites"
          description="Keep all your favorite books in one place."
          href="/favorites"
          icon="❤️"
        />

        <FeatureCard
          title="Settings"
          description="Customize your Book Explorer experience."
          href="/settings"
          icon="⚙️"
        />

        <FeatureCard
          title="Health Check"
          description="Verify that the application is working correctly."
          href="/health"
          icon="💚"
        />

        <FeatureCard
          title="About"
          description="Learn more about the Book Explorer project."
          href="/about"
          icon="ℹ️"
        />
      </section>
    </main>
  );
}