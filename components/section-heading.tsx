export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  id?: string;
}) {
  return (
    <div className="mb-10 grid gap-4 md:grid-cols-12 md:items-end">
      <div className="md:col-span-7">
        <span className="label block">{eyebrow}</span>
        <h2
          id={id}
          className="mt-3 font-display text-3xl leading-[1.05] tracking-tight text-ink sm:text-4xl"
        >
          {title}
        </h2>
      </div>
      {description && (
        <p className="text-sm leading-6 text-muted md:col-span-5 md:text-right">
          {description}
        </p>
      )}
    </div>
  );
}
