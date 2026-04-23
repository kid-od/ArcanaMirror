type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className="apple-eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-4 text-[var(--color-foreground)]">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-[var(--color-muted)] md:text-[1.05rem]">
        {description}
      </p>
    </div>
  );
}
