import Link from 'next/link';

type StatePanelProps = {
  title: string;
  description: string;
  eyebrow?: string;
  tone?: 'default' | 'error' | 'success';
  compact?: boolean;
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
  compact = false,
  action,
}: StatePanelProps) {
  return (
    <section
      className={`${compact ? 'rounded-[1.35rem] p-4' : 'rounded-[1.9rem] p-6'} border backdrop-blur-[16px] ${toneStyles[tone]}`}
    >
      {eyebrow ? (
        <p className="apple-eyebrow">{eyebrow}</p>
      ) : null}
      <h2
        className={`${compact ? 'mt-2 text-xl leading-snug' : 'mt-3 text-3xl'} font-semibold tracking-[-0.035em] text-[var(--color-foreground)]`}
      >
        {title}
      </h2>
      <p
        className={`${compact ? 'mt-2 leading-6' : 'mt-3 leading-7'} max-w-2xl text-sm text-[var(--color-muted)]`}
      >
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
