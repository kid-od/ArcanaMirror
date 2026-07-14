import Link from 'next/link';
import { SectionHeading } from '@/src/components/section-heading';
import { StatePanel } from '@/src/components/state-panel';
import { TarotCardVisual } from '@/src/components/tarot-card-visual';
import { getCards } from '@/src/lib/tarot-api';
import { getRequestLocale } from '@/src/i18n/locale';
import { getMessages } from '@/src/i18n/messages';

export const dynamic = 'force-dynamic';

function getDayOfYear(date: Date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();

  return Math.floor(diff / 86_400_000);
}

export default async function HomePage() {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const cardsResponse = await getCards(locale).catch(() => null);
  const dailyCard =
    cardsResponse && cardsResponse.items.length > 0
      ? cardsResponse.items[getDayOfYear(new Date()) % cardsResponse.items.length]
      : null;

  return (
    <div className="arcana-home space-y-8 lg:space-y-10">
      <section className="arcana-home-hero overflow-hidden rounded-[2rem]">
        <div className="arcana-home-hero__constellation" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="arcana-home-hero__content">
          <div className="min-w-0 max-w-[44rem]">
            <p className="apple-eyebrow">{messages.home.heroEyebrow}</p>
            <h1 className="hero-title mt-5 max-w-4xl text-white">
              {messages.home.heroTitle}
            </h1>
            <p className="mt-7 max-w-2xl text-[1.05rem] leading-8 text-white/68 md:text-lg md:leading-9">
              {messages.home.heroDescription}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/draw/single"
                className="apple-button-primary inline-flex justify-center rounded-full px-6 py-3 text-sm font-medium"
              >
                {messages.home.startReading}
              </Link>
              <Link
                href="/cards"
                className="apple-button-secondary inline-flex justify-center rounded-full px-6 py-3 text-sm"
              >
                {messages.home.exploreCards}
              </Link>
            </div>
          </div>

          <div className="arcana-daily-panel min-w-0 rounded-[1.5rem] p-5 sm:p-6">
            <div className="grid gap-4 min-w-0">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="apple-eyebrow">{messages.home.dailyEyebrow}</p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-white">
                    {messages.home.dailyTitle}
                  </h2>
                </div>
                <div className="rounded-full border border-white/12 bg-white/8 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/70">
                  Arcana Mirror
                </div>
              </div>

              {dailyCard ? (
                <div className="mt-4 grid gap-5 sm:grid-cols-[7.5rem_1fr] sm:items-center">
                  <Link
                    href={`/cards/${dailyCard.slug}`}
                    className="interactive-surface mx-auto block w-full max-w-[8rem] rounded-[1.2rem]"
                  >
                    <TarotCardVisual
                      locale={locale}
                      name={dailyCard.name}
                      imageUrl={dailyCard.imageUrl}
                      arcana={dailyCard.arcana}
                      suit={dailyCard.suit}
                      details="compact"
                      className="mx-auto w-full"
                    />
                  </Link>
                  <div className="min-w-0">
                    <p className="font-display text-3xl text-white">
                      {dailyCard.name}
                    </p>
                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-white/62">
                      {dailyCard.description}
                    </p>
                    <Link
                      href={`/cards/${dailyCard.slug}`}
                      className="apple-button-secondary mt-5 inline-flex rounded-full px-4 py-2 text-sm"
                    >
                      {messages.home.readGuidance}
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="arcana-daily-empty mt-4">
                  <StatePanel
                    compact
                    eyebrow={messages.home.dailyUnavailableEyebrow}
                    title={messages.home.dailyUnavailableTitle}
                    description={messages.home.dailyUnavailableDescription}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="arcana-home-hero__rail">
          <article>
            <p className="apple-eyebrow">{messages.home.singleEyebrow}</p>
            <h2>{messages.home.singleTitle}</h2>
            <p>{messages.home.singleDescription}</p>
          </article>
          <article>
            <p className="apple-eyebrow">{messages.home.threeEyebrow}</p>
            <h2>{messages.home.threeTitle}</h2>
            <p>{messages.home.threeDescription}</p>
          </article>
          <article>
            <p className="apple-eyebrow">{messages.home.philosophyEyebrow}</p>
            <h2>{messages.home.philosophyTitle}</h2>
            <p>{messages.home.philosophyParagraphs[0]}</p>
          </article>
        </div>
      </section>

      <section className="grid gap-5 lg:grid-cols-[1.28fr_0.72fr]">
        <div className="arcana-ritual-panel rounded-[2rem] p-6 md:p-8">
          <SectionHeading
            eyebrow={messages.home.chooseEyebrow}
            title={messages.home.chooseTitle}
            description={messages.home.chooseDescription}
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Link
              href="/draw/single"
              className="arcana-ritual-choice interactive-surface block rounded-[1.4rem] p-5"
            >
              <p className="apple-eyebrow">{messages.home.fastEyebrow}</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[var(--color-foreground)]">
                {messages.home.fastTitle}
              </h3>
              <p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">
                {messages.home.fastDescription}
              </p>
              <span
                className="apple-button-secondary mt-8 inline-flex rounded-full px-5 py-3 text-sm"
              >
                {messages.home.drawOne}
              </span>
            </Link>

            <Link
              href="/draw/three"
              className="arcana-ritual-choice interactive-surface block rounded-[1.4rem] p-5"
            >
              <p className="apple-eyebrow">{messages.home.arcEyebrow}</p>
              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[var(--color-foreground)]">
                {messages.home.arcTitle}
              </h3>
              <p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">
                {messages.home.arcDescription}
              </p>
              <span
                className="apple-button-secondary mt-8 inline-flex rounded-full px-5 py-3 text-sm"
              >
                {messages.home.drawThree}
              </span>
            </Link>
          </div>
        </div>

        <div className="arcana-philosophy-panel rounded-[2rem] p-6 md:p-8">
          <p className="apple-eyebrow">{messages.home.philosophyEyebrow}</p>
          <h2 className="section-title mt-4 text-white">
            {messages.home.philosophyTitle}
          </h2>
          <div className="mt-6 space-y-4 text-sm leading-8 text-white/78">
            {messages.home.philosophyParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link
            href="/about"
            className="apple-button-primary mt-8 inline-flex rounded-full px-5 py-3 text-sm font-medium"
          >
            {messages.home.readGuidance}
          </Link>
        </div>
      </section>
    </div>
  );
}
