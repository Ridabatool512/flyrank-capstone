import PageHeader from "@/components/PageHeader";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        icon="ℹ️"
        title="About Book Explorer"
        description="A modern web application built with Next.js."
      />

      <div className="rounded-xl border p-8">
        <p className="text-gray-600">
          Book Explorer is being developed as part of the FlyRank AI Engineering Internship. This foundation demonstrates routing, layouts, responsive design, and server-side data fetching using the Next.js App Router.
        </p>
      </div>
    </main>
  );
}