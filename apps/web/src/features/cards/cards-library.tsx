'use client';

import Link from 'next/link';
import { useDeferredValue, useMemo, useState } from 'react';
import { SectionHeading } from '@/src/components/section-heading';
import { StatePanel } from '@/src/components/state-panel';
import { TarotCardVisual } from '@/src/components/tarot-card-visual';
import { useLocale } from '@/src/i18n/locale-provider';
import { CardFilter, CardSummary } from '@/src/lib/tarot-api';

type CardsLibraryProps = {
  cards: CardSummary[];
  filters: CardFilter[];
};

export function CardsLibrary({ cards, filters }: CardsLibraryProps) {
  const { locale, messages } = useLocale();
  const [activeFilter, setActiveFilter] = useState('all');
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query.trim().toLowerCase());

  const visibleCards = useMemo(() => {
    return cards.filter((card) => {
      const matchesFilter =
        activeFilter === 'all' ? true : card.filterKey === activeFilter;
      const matchesQuery =
        deferredQuery.length === 0
          ? true
          : `${card.name} ${card.description} ${card.keywords.join(' ')}`
              .toLowerCase()
              .includes(deferredQuery);

      return matchesFilter && matchesQuery;
    });
  }, [activeFilter, cards, deferredQuery]);

  return (
    <div className="space-y-12">
      <section className="glass-panel-soft rounded-[2.3rem] p-6 md:p-8">
        <SectionHeading
          eyebrow={messages.cards.headingEyebrow}
          title={messages.cards.headingTitle}
          description={messages.cards.headingDescription}
        />

        <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <label className="block">
            <span className="sr-only">{messages.cards.searchLabel}</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={messages.cards.searchPlaceholder}
              className="apple-input w-full rounded-full px-5 py-3 text-sm"
            />
          </label>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const active = filter.id === activeFilter;

              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  data-active={active}
                  className="apple-chip rounded-full px-4 py-2 text-sm"
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {visibleCards.length === 0 ? (
        <StatePanel
          eyebrow={messages.cards.noMatchesEyebrow}
          title={messages.cards.noMatchesTitle}
          description={messages.cards.noMatchesDescription}
        />
      ) : (
        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {visibleCards.map((card) => (
            <Link
              key={card.id}
              href={`/cards/${card.slug}`}
              className="interactive-surface flex h-full flex-col gap-5 rounded-[2rem] bg-[var(--color-surface-lowest)] p-4 shadow-[var(--shadow-soft)]"
            >
              <TarotCardVisual
                locale={locale}
                name={card.name}
                imageUrl={card.imageUrl}
                arcana={card.arcana}
                suit={card.suit}
                details="compact"
                className="w-full shrink-0"
              />
              <div className="px-2 pb-2">
                <p className="font-display text-2xl text-[var(--color-foreground)]">
                  {card.name}
                </p>
                <p className="mt-3 text-sm leading-8 text-[var(--color-muted)]">
                  {card.description}
                </p>
              </div>
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
