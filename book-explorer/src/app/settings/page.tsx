import PageHeader from "@/components/PageHeader";

export default function SettingsPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-12">
      <PageHeader
        icon="⚙️"
        title="Settings"
        description="Customize your Book Explorer experience."
      />

      <div className="rounded-xl border p-8">
        <p className="text-gray-600">
          Theme, language, and personalization options will be added in a future phase.
        </p>
      </div>
    </main>
  );
}