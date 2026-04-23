import Link from 'next/link';

type StatePanelProps = {
  title: string;
  description: string;
  eyebrow?: string;
  tone?: 'default' | 'error' | 'success';
  action?: {
    href: string;
    label: string;
  };
};

const toneStyles = {
  default:
    'border-[var(--color-border)] bg-[var(--color-panel)] shadow-[var(--shadow-strong)]',
  error:
    'border-[rgba(244,63,94,0.18)] bg-[rgba(255,244,246,0.78)] shadow-[0_24px_70px_rgba(244,63,94,0.08)]',
  success:
    'border-[rgba(16,185,129,0.18)] bg-[rgba(236,253,245,0.78)] shadow-[0_24px_70px_rgba(16,185,129,0.08)]',
} as const;

export function StatePanel({
  title,
  description,
  eyebrow,
  tone = 'default',
  action,
}: StatePanelProps) {
  return (
    <section
      className={`rounded-[1.9rem] border p-6 backdrop-blur-[16px] ${toneStyles[tone]}`}
    >
      {eyebrow ? (
        <p className="apple-eyebrow">{eyebrow}</p>
      ) : null}
      <h2 className="mt-3 text-3xl font-semibold tracking-[-0.04em] text-[var(--color-foreground)]">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
        {description}
      </p>
      {action ? (
        <Link
          href={action.href}
          className="apple-button-secondary mt-6 inline-flex rounded-full px-4 py-2 text-sm"
        >
          {action.label}
        </Link>
      ) : null}
    </section>
  );
}
