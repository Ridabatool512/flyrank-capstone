import Link from "next/link";

type FeatureCardProps = {
  title: string;
  description: string;
  href: string;
  icon: string;
};

export default function FeatureCard({
  title,
  description,
  href,
  icon,
}: FeatureCardProps) {
  return (
    <Link
      href={href}
      className="rounded-xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="text-4xl">{icon}</div>

      <h3 className="mt-4 text-xl font-semibold">
        {title}
      </h3>

      <p className="mt-2 text-sm text-gray-600">
        {description}
      </p>
    </Link>
  );
}