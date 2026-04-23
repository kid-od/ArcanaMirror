import { notFound } from 'next/navigation';
import { StatePanel } from '@/src/components/state-panel';
import { TarotCardVisual } from '@/src/components/tarot-card-visual';
import { ApiError, getCard } from '@/src/lib/tarot-api';
import { getRequestLocale } from '@/src/i18n/locale';
import { getMessages } from '@/src/i18n/messages';

export const dynamic = 'force-dynamic';

type CardDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

function getSuitLabel(
  suit: string | null,
  locale: 'en' | 'zh',
) {
  if (!suit) {
    return '';
  }

  const labels = {
    en: {
      cups: 'Cups',
      swords: 'Swords',
      wands: 'Wands',
      pentacles: 'Pentacles',
    },
    zh: {
      cups: '圣杯',
      swords: '宝剑',
      wands: '权杖',
      pentacles: '星币',
    },
  } as const;

  return labels[locale][suit as keyof (typeof labels)[typeof locale]] ?? suit;
}

export async function generateMetadata({ params }: CardDetailPageProps) {
  const { slug } = await params;

  return {
    title: slug.replace(/-/g, ' '),
  };
}

export default async function CardDetailPage({ params }: CardDetailPageProps) {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const { slug } = await params;
  const result = await getCard(slug, locale)
    .then((card) => ({ card, error: null as null | unknown }))
    .catch((error: unknown) => ({ card: null, error }));

  if (result.error) {
    if (result.error instanceof ApiError && result.error.status === 404) {
      notFound();
    }

    return (
      <StatePanel
        tone="error"
        eyebrow={messages.cards.cardErrorEyebrow}
        title={messages.cards.cardErrorTitle}
        description={messages.cards.cardErrorDescription}
      />
    );
  }

  if (!result.card) {
    return null;
  }

  const card = result.card;

  return (
    <div className="space-y-12">
      <section className="glass-panel-soft grid gap-8 rounded-[2.3rem] p-6 md:p-8 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:items-start">
        <TarotCardVisual
          locale={locale}
          name={card.name}
          imageUrl={card.imageUrl}
          arcana={card.arcana}
          suit={card.suit}
          details="compact"
          className="mx-auto w-full max-w-md"
        />

        <div className="min-w-0">
          <p className="apple-eyebrow">
            {card.arcana === 'major'
              ? messages.cards.majorArcana
              : `${getSuitLabel(card.suit, locale)} ${messages.cards.suitSuffix}`}
          </p>
          <h1 className="section-title mt-4 text-[var(--color-foreground)]">
            {card.name}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-muted)]">
            {card.description}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {card.keywords.map((keyword) => (
              <span
                key={keyword}
                className="apple-chip rounded-full px-4 py-2 text-xs uppercase tracking-[0.28em]"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <article className="rounded-[2rem] bg-[var(--color-surface-lowest)] p-6 shadow-[var(--shadow-soft)]">
          <p className="apple-eyebrow">{messages.cards.upright}</p>
          <p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">
            {card.uprightMeaning}
          </p>
        </article>

        <article className="rounded-[2rem] bg-[var(--color-surface-lowest)] p-6 shadow-[var(--shadow-soft)]">
          <p className="apple-eyebrow">{messages.cards.reversed}</p>
          <p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">
            {card.reversedMeaning}
          </p>
        </article>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        <article className="glass-panel-dark rounded-[2rem] p-6">
          <p className="apple-eyebrow">{messages.cards.emotionalMeaning}</p>
          <p className="mt-4 text-sm leading-8 text-white/78">
            {card.emotionalMeaning}
          </p>
        </article>

        <article className="rounded-[2rem] bg-[var(--color-surface-lowest)] p-6 shadow-[var(--shadow-soft)]">
          <p className="apple-eyebrow">{messages.cards.relationshipMeaning}</p>
          <p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">
            {card.relationshipMeaning}
          </p>
        </article>

        <article className="rounded-[2rem] bg-[var(--color-surface-lowest)] p-6 shadow-[var(--shadow-soft)]">
          <p className="apple-eyebrow">{messages.cards.careerMeaning}</p>
          <p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">
            {card.careerMeaning}
          </p>
        </article>
      </section>
    </div>
  );
}
