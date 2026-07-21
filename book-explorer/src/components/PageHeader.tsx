type PageHeaderProps = {
  title: string;
  description: string;
  icon: string;
};

export default function PageHeader({
  title,
  description,
  icon,
}: PageHeaderProps) {
  return (
    <section className="mb-10 text-center">
      <div className="text-6xl">{icon}</div>

      <h1 className="mt-4 text-4xl font-bold">
        {title}
      </h1>

      <p className="mx-auto mt-4 max-w-2xl text-gray-600">
        {description}
      </p>
    </section>
  );
}