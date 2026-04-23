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
    <div className="space-y-12 lg:space-y-14">
      <section className="glass-panel glass-panel-strong hero-gradient overflow-hidden rounded-[2.8rem] px-6 py-10 md:px-8 md:py-12 lg:px-10 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div className="min-w-0">
            <p className="apple-eyebrow">{messages.home.heroEyebrow}</p>
            <h1 className="hero-title mt-5 max-w-4xl text-[var(--color-foreground)]">
              {messages.home.heroTitle}
            </h1>
            <p className="mt-7 max-w-2xl text-[1.05rem] leading-8 text-[var(--color-muted)] md:text-xl md:leading-9">
              {messages.home.heroDescription}
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/draw/single"
                className="apple-button-primary inline-flex rounded-full px-6 py-3 text-sm font-medium"
              >
                {messages.home.startReading}
              </Link>
              <Link
                href="/cards"
                className="apple-button-secondary inline-flex rounded-full px-6 py-3 text-sm"
              >
                {messages.home.exploreCards}
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <article className="rounded-[1.7rem] bg-[var(--color-surface-low)] px-4 py-4">
                <p className="apple-eyebrow">{messages.home.singleEyebrow}</p>
                <h2 className="mt-3 text-lg font-semibold tracking-[-0.03em] text-[var(--color-foreground)]">
                  {messages.home.singleTitle}
                </h2>
                <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                  {messages.home.singleDescription}
                </p>
              </article>

              <article className="rounded-[1.7rem] bg-[var(--color-surface-low)] px-4 py-4">
                <p className="apple-eyebrow">{messages.home.threeEyebrow}</p>
                <h2 className="mt-3 text-lg font-semibold tracking-[-0.03em] text-[var(--color-foreground)]">
                  {messages.home.threeTitle}
                </h2>
                <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                  {messages.home.threeDescription}
                </p>
              </article>

              <article className="glass-panel-dark rounded-[1.9rem] px-5 py-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-white/70">
                  {messages.home.philosophyEyebrow}
                </p>
                <h2 className="mt-3 text-xl font-extrabold tracking-[-0.04em] text-white">
                  {messages.home.philosophyTitle}
                </h2>
                <p className="mt-3 text-sm leading-7 text-white/74">
                  {messages.home.philosophyParagraphs[0]}
                </p>
              </article>
            </div>
          </div>

          <div className="grid gap-4 min-w-0">
            <div className="glass-panel-soft rounded-[2.1rem] p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="apple-eyebrow">{messages.home.dailyEyebrow}</p>
                  <h2 className="mt-3 text-2xl font-semibold tracking-[-0.025em] text-[var(--color-foreground)]">
                    {messages.home.dailyTitle}
                  </h2>
                </div>
                <div className="rounded-full bg-[var(--color-command-soft)] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-[var(--color-command-strong)]">
                  Arcana Mirror
                </div>
              </div>

              {dailyCard ? (
                <div className="mt-5 grid gap-5 md:grid-cols-[0.92fr_1.08fr] md:items-center">
                  <Link
                    href={`/cards/${dailyCard.slug}`}
                    className="interactive-surface mx-auto block w-full max-w-[18rem] rounded-[2rem]"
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
                    <p className="font-display text-3xl text-[var(--color-foreground)]">
                      {dailyCard.name}
                    </p>
                    <p className="mt-4 text-sm leading-8 text-[var(--color-muted)]">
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
                <div className="mt-5">
                  <StatePanel
                    eyebrow={messages.home.dailyUnavailableEyebrow}
                    title={messages.home.dailyUnavailableTitle}
                    description={messages.home.dailyUnavailableDescription}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.16fr_0.84fr]">
        <div className="glass-panel-soft rounded-[2.3rem] p-6 md:p-8">
          <SectionHeading
            eyebrow={messages.home.chooseEyebrow}
            title={messages.home.chooseTitle}
            description={messages.home.chooseDescription}
          />

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <Link
              href="/draw/single"
              className="interactive-surface glass-panel-soft block rounded-[1.9rem] p-5"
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
              className="interactive-surface glass-panel-soft block rounded-[1.9rem] p-5"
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

        <div className="glass-panel-dark rounded-[2.3rem] p-6 md:p-8">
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
