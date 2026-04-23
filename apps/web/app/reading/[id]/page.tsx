import Link from 'next/link';
import { StatePanel } from '@/src/components/state-panel';
import { TarotCardVisual } from '@/src/components/tarot-card-visual';
import { ApiError, getReading, ThreeCardInterpretation } from '@/src/lib/tarot-api';
import { getRequestLocale } from '@/src/i18n/locale';
import { getMessages } from '@/src/i18n/messages';
import { AppLocale } from '@/src/i18n/shared';

export const dynamic = 'force-dynamic';

type ReadingPageProps = {
  params: Promise<{
    id: string;
  }>;
};

function formatReadingTime(value: string, locale: AppLocale) {
  return new Intl.DateTimeFormat(locale === 'zh' ? 'zh-CN' : 'en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value));
}

function hasPositionInsights(
  interpretation: unknown,
): interpretation is ThreeCardInterpretation {
  return (
    typeof interpretation === 'object' &&
    interpretation !== null &&
    'positionInsights' in interpretation
  );
}

function getOrientationLabel(
  orientation: 'upright' | 'reversed',
  locale: AppLocale,
) {
  if (locale === 'zh') {
    return orientation === 'upright' ? '正位' : '逆位';
  }

  return orientation === 'upright' ? 'Upright' : 'Reversed';
}

export async function generateMetadata({ params }: ReadingPageProps) {
  const { id } = await params;

  return {
    title: `Reading ${id.slice(0, 8)}`,
  };
}

export default async function ReadingPage({ params }: ReadingPageProps) {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const { id } = await params;
  const result = await getReading(id, locale)
    .then((reading) => ({ reading, error: null as null | unknown }))
    .catch((error: unknown) => ({ reading: null, error }));

  if (result.error) {
    const description =
      result.error instanceof ApiError && result.error.status === 404
        ? messages.reading.errorDescriptionNotFound
        : messages.reading.errorDescriptionApi;

    return (
      <StatePanel
        tone="error"
        eyebrow={messages.reading.errorEyebrow}
        title={messages.reading.errorTitle}
        description={description}
      />
    );
  }

  if (!result.reading) {
    return null;
  }

  const reading = result.reading;
  const threeCardInterpretation = hasPositionInsights(reading.interpretation)
    ? reading.interpretation
    : null;
  const singleCardInterpretation = threeCardInterpretation
    ? null
    : reading.interpretation;

  return (
    <div className="space-y-12">
      <section className="glass-panel-soft rounded-[2.3rem] p-6 md:p-8">
        <p className="apple-eyebrow">{messages.reading.resultEyebrow}</p>
        <h1 className="section-title mt-4 text-[var(--color-foreground)]">
          {reading.spreadType === 'single'
            ? messages.reading.singleTitle
            : messages.reading.threeTitle}
        </h1>
        <div className="mt-6 grid gap-4 text-sm text-[var(--color-muted)] md:grid-cols-3">
          <div>
            <p className="apple-eyebrow">{messages.reading.question}</p>
            <p className="mt-2 leading-7">{reading.question}</p>
          </div>
          <div>
            <p className="apple-eyebrow">{messages.reading.spread}</p>
            <p className="mt-2 leading-7">
              {reading.spreadType === 'single'
                ? messages.reading.spreadSingle
                : messages.reading.spreadThree}
            </p>
          </div>
          <div>
            <p className="apple-eyebrow">{messages.reading.timestamp}</p>
            <p className="mt-2 leading-7">
              {formatReadingTime(reading.createdAt, locale)}
            </p>
          </div>
        </div>
      </section>

      {singleCardInterpretation ? (
        <>
          <section className="glass-panel-soft rounded-[2.1rem] p-5 lg:p-6">
            <div className="grid gap-8 lg:grid-cols-[minmax(19rem,0.72fr)_minmax(0,1.28fr)] lg:items-start">
              <div>
                <p className="apple-eyebrow">{messages.reading.singleCardEyebrow}</p>
                <div className="glass-panel-soft mt-4 rounded-[1.8rem] p-4">
                  <p className="apple-eyebrow">{reading.cards[0].positionLabel}</p>
                  <Link
                    href={`/cards/${reading.cards[0].slug}`}
                    className="interactive-surface mt-4 block rounded-[2rem]"
                  >
                    <TarotCardVisual
                      locale={locale}
                      name={reading.cards[0].name}
                      imageUrl={reading.cards[0].imageUrl}
                      arcana={reading.cards[0].arcana}
                      suit={reading.cards[0].suit}
                      orientation={reading.cards[0].orientation}
                      details="compact"
                      className="mx-auto w-full max-w-md"
                    />
                  </Link>
                  <div className="mt-5">
                    <h2 className="font-display text-4xl text-[var(--color-foreground)]">
                      {reading.cards[0].name}
                    </h2>
                    <p className="mt-2 text-sm text-[var(--color-muted)]">
                      {getOrientationLabel(reading.cards[0].orientation, locale)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {reading.cards[0].keywords.slice(0, 5).map((keyword) => (
                    <span
                      key={keyword}
                      className="apple-chip rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.22em]"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>

                <article className="glass-panel-soft rounded-[1.6rem] p-5">
                  <p className="apple-eyebrow">{messages.reading.contextEyebrow}</p>
                  <p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">
                    {reading.cards[0].context}
                  </p>
                </article>

                <article className="glass-panel-soft rounded-[1.6rem] p-5">
                  <p className="apple-eyebrow">{messages.reading.meaningEyebrow}</p>
                  <p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">
                    {reading.cards[0].meaning}
                  </p>
                </article>
              </div>
            </div>
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <article className="glass-panel-dark rounded-[2rem] p-6">
              <p className="apple-eyebrow">{messages.reading.combinedEyebrow}</p>
              <h2 className="section-title mt-4 text-white">
                {messages.reading.combinedTitle}
              </h2>
              <div className="mt-6 space-y-5 text-sm leading-8 text-white/78">
                <p>{singleCardInterpretation.deeperReading}</p>
                <p>{singleCardInterpretation.guidance}</p>
              </div>
            </article>

            <article className="glass-panel glass-panel-strong rounded-[2rem] p-6">
              <p className="apple-eyebrow">{messages.reading.reflectionEyebrow}</p>
              <h2 className="section-title mt-4 text-[var(--color-foreground)]">
                {messages.reading.reflectionTitle}
              </h2>
              <p className="mt-6 text-sm leading-8 text-[var(--color-muted)]">
                {singleCardInterpretation.reflectionPrompt}
              </p>
            </article>
          </section>
        </>
      ) : null}

      {threeCardInterpretation ? (
        <>
          <section className="grid gap-6 lg:grid-cols-3">
            {reading.cards.map((card) => (
              <article
                key={`${card.slug}-${card.position}`}
                className="rounded-[2rem] bg-[var(--color-surface-lowest)] p-5 shadow-[var(--shadow-soft)]"
              >
                <div>
                  <p className="apple-eyebrow">{card.positionLabel}</p>
                  <Link
                    href={`/cards/${card.slug}`}
                    className="interactive-surface mt-4 block rounded-[2rem]"
                  >
                    <TarotCardVisual
                      locale={locale}
                      name={card.name}
                      imageUrl={card.imageUrl}
                      arcana={card.arcana}
                      suit={card.suit}
                      orientation={card.orientation}
                      details="compact"
                      className="mx-auto w-full max-w-md"
                    />
                  </Link>
                </div>

                <div className="mt-5">
                  <h2 className="font-display text-3xl text-[var(--color-foreground)]">
                    {card.name}
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full border border-[var(--color-border-soft)] bg-[var(--color-button-secondary-bg)] px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-[var(--color-accent-soft)]">
                      {getOrientationLabel(card.orientation, locale)}
                    </span>
                    {card.keywords.slice(0, 4).map((keyword) => (
                      <span
                        key={keyword}
                        className="apple-chip rounded-full px-3 py-1 text-[11px] uppercase tracking-[0.22em]"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 space-y-4 text-sm leading-8 text-[var(--color-muted)]">
                    <p>{card.context}</p>
                    <p>{card.meaning}</p>
                  </div>
                </div>
              </article>
            ))}
          </section>

          <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            <article className="glass-panel-dark rounded-[2rem] p-6">
              <p className="apple-eyebrow">{messages.reading.combinedEyebrow}</p>
              <h2 className="section-title mt-4 text-white">
                {messages.reading.combinedTitle}
              </h2>
              <div className="mt-6 space-y-5 text-sm leading-8 text-white/78">
                <p>{threeCardInterpretation.deeperReading}</p>
                <p>{threeCardInterpretation.tensionOrTransition}</p>
                <p>{threeCardInterpretation.guidance}</p>
              </div>
            </article>

            <article className="glass-panel glass-panel-strong rounded-[2rem] p-6">
              <p className="apple-eyebrow">{messages.reading.reflectionEyebrow}</p>
              <h2 className="section-title mt-4 text-[var(--color-foreground)]">
                {messages.reading.reflectionTitle}
              </h2>
              <p className="mt-6 text-sm leading-8 text-[var(--color-muted)]">
                {threeCardInterpretation.reflectionPrompt}
              </p>
            </article>
          </section>

          <section className="glass-panel-soft rounded-[2.3rem] p-6 md:p-8">
            <p className="apple-eyebrow">{messages.reading.positionEyebrow}</p>
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {threeCardInterpretation.positionInsights.map((insight) => (
                <article
                  key={insight.position}
                  className="glass-panel-soft rounded-[1.7rem] p-5"
                >
                  <p className="apple-eyebrow">{insight.title}</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                    {insight.summary}
                  </p>
                </article>
              ))}
            </div>
          </section>
        </>
      ) : null}
    </div>
  );
}
