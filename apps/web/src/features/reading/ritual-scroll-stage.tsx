'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useCoarsePointer } from '@/src/hooks/use-coarse-pointer';
import { getMessages } from '@/src/i18n/messages';
import { AppLocale } from '@/src/i18n/shared';
import { CardSummary } from '@/src/lib/tarot-api';
import {
  createRitualDeck,
  getRibbonWindow,
  RitualDeckCard,
  wrapIndex,
} from './ritual-deck';

export type RitualChapter =
  | 'question'
  | 'descent'
  | 'shuffle'
  | 'seal'
  | 'reveal';

type RitualStage = Exclude<RitualChapter, 'question' | 'reveal'>;

type RitualScrollStageProps = {
  locale: AppLocale;
  spreadType: 'single' | 'three';
  question: string;
  questionReady: boolean;
  ritualStarted: boolean;
  cards: CardSummary[];
  deckSeed: string;
  canConfirm: boolean;
  readingReady: boolean;
  isSubmitting: boolean;
  error: string;
  onSealDraw: (selectedCardIds: string[]) => void;
  onChapterChange: (chapter: RitualStage) => void;
};

function getQuestionExcerpt(
  question: string,
  questionReady: boolean,
  fallback: string,
) {
  if (!questionReady) {
    return fallback;
  }

  const trimmed = question.trim();

  return trimmed.length > 120 ? `${trimmed.slice(0, 117)}...` : trimmed;
}

function getStageCopy(
  locale: AppLocale,
  spreadType: 'single' | 'three',
  stage: RitualStage,
  selectedCount: number,
  requiredSelections: number,
) {
  const messages = getMessages(locale);
  const copy = messages.ritualStage.stageCopy;

  if (stage === 'descent') {
    return copy.descent;
  }

  if (stage === 'shuffle') {
    return {
      eyebrow:
        spreadType === 'single'
          ? copy.shuffleSingle.eyebrow
          : copy.shuffleThree.eyebrow,
      title:
        spreadType === 'single'
          ? copy.shuffleSingle.title
          : copy.shuffleThree.title,
      body:
        spreadType === 'single'
          ? copy.shuffleSingle.body
          : `${copy.shuffleThree.bodyPrefix}${requiredSelections}${copy.shuffleThree.bodyMiddle}${selectedCount} ${
              selectedCount === 1
                ? copy.shuffleThree.bodySingular
                : copy.shuffleThree.bodyPlural
            }${copy.shuffleThree.bodySuffix}`,
      cue:
        spreadType === 'single'
          ? copy.shuffleSingle.cue
          : copy.shuffleThree.cue,
    };
  }

  return {
    eyebrow:
      spreadType === 'single' ? copy.sealSingle.eyebrow : copy.sealThree.eyebrow,
    title:
      spreadType === 'single'
        ? copy.sealSingle.title
        : copy.sealThree.title,
    body:
      spreadType === 'single'
        ? copy.sealSingle.body
        : copy.sealThree.body,
    cue: spreadType === 'single' ? copy.sealSingle.cue : copy.sealThree.cue,
  };
}

function getProgressWidth(stage: RitualStage, selectedCount: number, requiredSelections: number) {
  if (stage === 'descent') {
    return '16%';
  }

  if (stage === 'shuffle') {
    const ratio = selectedCount / Math.max(requiredSelections, 1);
    return `${40 + ratio * 32}%`;
  }

  return '100%';
}

function DeckBack({
  locale,
  card,
  distance,
  selected,
  disabled,
  reducedMotion,
  touchOptimizedMotion,
  onSelect,
}: {
  locale: AppLocale;
  card: RitualDeckCard;
  distance: number;
  selected: boolean;
  disabled: boolean;
  reducedMotion: boolean;
  touchOptimizedMotion: boolean;
  onSelect: () => void;
}) {
  const messages = getMessages(locale);
  const focusScale = distance === 0 ? 1 : distance === 1 ? 0.94 : distance === 2 ? 0.84 : 0.74;
  const focusOpacity = distance === 0 ? 1 : distance === 1 ? 0.78 : distance === 2 ? 0.48 : 0.22;
  const motionDuration = reducedMotion ? 0 : touchOptimizedMotion ? 0.2 : 0.34;
  const accentClass =
    card.accent === 'gold'
      ? 'from-[rgba(200,169,94,0.28)]'
      : card.accent === 'violet'
        ? 'from-[rgba(143,120,214,0.24)]'
        : 'from-[rgba(118,152,195,0.18)]';

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      disabled={disabled || selected}
      aria-label={
        selected
          ? `${card.name} ${messages.ritualStage.deck.alreadyDrawn}`
          : `${messages.ritualStage.deck.draw} ${card.name}`
      }
      animate={{
        rotate: selected ? card.tilt * 0.35 : card.tilt,
        y: selected ? -42 : card.lift,
        opacity: selected ? 0.16 : focusOpacity,
        scale: selected ? 0.86 : focusScale,
      }}
      transition={{
        duration: motionDuration,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={
        !disabled && !selected && !reducedMotion && !touchOptimizedMotion && distance <= 1
          ? { y: card.lift - 6, scale: Math.min(focusScale + 0.04, 1.04) }
          : undefined
      }
      whileTap={
        !disabled && !selected && !reducedMotion
          ? { scale: focusScale * (touchOptimizedMotion ? 0.985 : 0.97) }
          : undefined
      }
      style={{ zIndex: selected ? 1 : Math.max(3, 10 - distance) }}
      className="group relative block aspect-[3/5] w-[4.6rem] rounded-[1rem] bg-transparent p-0 text-left disabled:cursor-default sm:w-[5rem] lg:w-[5.4rem]"
    >
      <span className="sr-only">{card.name}</span>
      <div className="relative h-full overflow-hidden rounded-[1rem] border border-[rgba(255,255,255,0.16)] bg-[linear-gradient(180deg,_rgba(10,14,26,0.98),_rgba(23,30,51,0.98))] shadow-[0_16px_34px_rgba(15,23,42,0.2)]">
        <div className={`absolute inset-0 bg-gradient-to-b ${accentClass} to-transparent opacity-80`} />
        <div className="absolute inset-[0.42rem] rounded-[0.8rem] border border-dashed border-[var(--color-accent)]/16" />
        <div className="absolute inset-x-0 top-[11%] flex justify-center gap-4 text-[7px] text-[var(--color-accent-soft)]/70">
          <span>+</span>
          <span>+</span>
          <span>+</span>
        </div>
        <div className="absolute inset-x-0 top-[18%] flex justify-center">
          <div className="h-10 w-10 rounded-full border border-[var(--color-accent)]/18 bg-[radial-gradient(circle,_rgba(200,169,94,0.18),_transparent_74%)]" />
        </div>
        <div className="absolute inset-x-0 top-[28%] flex justify-center">
          <div className="h-[4.5rem] w-[4.5rem] rounded-full border border-white/6" />
        </div>
        <div className="absolute inset-x-0 top-[39%] flex justify-center">
          <div className="h-4 w-4 rotate-45 border border-[var(--color-accent)]/16" />
        </div>
        <div className="absolute inset-x-[1rem] top-[56%] h-px bg-[linear-gradient(90deg,_transparent,_rgba(217,200,161,0.32),_transparent)]" />
        <div className="absolute inset-x-0 bottom-3 px-2 text-center">
          <p className="text-[7px] uppercase tracking-[0.32em] text-[var(--color-accent-soft)]">
            {messages.ritualStage.deck.brand}
          </p>
          <p className="mt-1.5 font-display text-[1rem] leading-tight text-white">
            {selected
              ? messages.ritualStage.trayDrawn
              : distance === 0
                ? messages.ritualStage.deck.choose
                : messages.ritualStage.deck.veiled}
          </p>
          <p className="mt-1 text-[8px] leading-4 text-[var(--color-muted)]">
            {selected
              ? messages.ritualStage.deck.resting
              : distance === 0
                ? messages.ritualStage.deck.clickCard
                : messages.ritualStage.deck.stayWithRibbon}
          </p>
        </div>
      </div>
    </motion.button>
  );
}

function SelectedTrayCard({
  locale,
  label,
  filled,
}: {
  locale: AppLocale;
  label: string;
  filled: boolean;
}) {
  const messages = getMessages(locale);

  return (
    <div className="glass-panel-soft rounded-[1.15rem] p-3">
      <p className="apple-eyebrow text-[10px]">{label}</p>
      <div className="mt-3 flex min-h-[5.9rem] items-center justify-center">
        {filled ? (
          <div className="relative aspect-[3/5] w-[4.3rem] overflow-hidden rounded-[0.9rem] border border-[rgba(255,255,255,0.16)] bg-[linear-gradient(180deg,_rgba(12,18,36,0.96),_rgba(27,34,57,0.96))] shadow-[0_14px_30px_rgba(15,23,42,0.18)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(143,120,214,0.16),_transparent_44%),radial-gradient(circle_at_bottom,_rgba(200,169,94,0.14),_transparent_52%)]" />
            <div className="absolute inset-[0.4rem] rounded-[0.7rem] border border-dashed border-[var(--color-accent)]/16" />
            <div className="absolute inset-x-0 top-[31%] flex justify-center">
              <div className="h-8 w-8 rounded-full border border-[var(--color-accent)]/16 bg-[radial-gradient(circle,_rgba(200,169,94,0.16),_transparent_72%)]" />
            </div>
            <div className="absolute inset-x-0 top-[43%] flex justify-center">
              <div className="h-4 w-4 rotate-45 border border-[var(--color-accent)]/16" />
            </div>
            <div className="absolute inset-x-0 bottom-2.5 text-center">
              <p className="text-[7px] uppercase tracking-[0.28em] text-[var(--color-accent-soft)]">
                {messages.ritualStage.traySelected}
              </p>
              <p className="mt-1 font-display text-[0.86rem] text-white">
                {messages.ritualStage.trayDrawn}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex h-full min-h-[5.9rem] w-full items-center justify-center rounded-[0.9rem] border border-dashed border-[var(--color-border-soft)] bg-[var(--color-reel-bg)] text-center text-[10px] uppercase tracking-[0.26em] text-[var(--color-muted)]">
            {messages.ritualStage.trayWaiting}
          </div>
        )}
      </div>
    </div>
  );
}

export function RitualCarouselStage({
  locale,
  spreadType,
  question,
  questionReady,
  ritualStarted,
  cards,
  deckSeed,
  canConfirm,
  readingReady,
  isSubmitting,
  error,
  onSealDraw,
  onChapterChange,
}: RitualScrollStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCoarsePointer = useCoarsePointer();
  const lastStepAtRef = useRef(0);
  const messages = getMessages(locale);
  const reducedMotion = Boolean(prefersReducedMotion);
  const touchOptimizedMotion = Boolean(isCoarsePointer);
  const ribbonMotionDuration = reducedMotion ? 0 : touchOptimizedMotion ? 0.18 : 0.32;
  const progressMotionDuration = reducedMotion ? 0 : touchOptimizedMotion ? 0.2 : 0.35;
  const stepCooldownMs = touchOptimizedMotion ? 170 : 110;
  const requiredSelections = spreadType === 'single' ? 1 : 3;
  const deck = useMemo(() => createRitualDeck(cards, deckSeed), [cards, deckSeed]);
  const slotLabels =
    spreadType === 'single'
      ? [messages.ritualStage.positions.single]
      : [
          messages.ritualStage.positions.past,
          messages.ritualStage.positions.present,
          messages.ritualStage.positions.future,
        ];
  const [selectedCards, setSelectedCards] = useState<RitualDeckCard[]>([]);
  const [centerIndex, setCenterIndex] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const selectionCount = selectedCards.length;
  const stage: RitualStage =
    selectionCount >= requiredSelections ? 'seal' : hasInteracted ? 'shuffle' : 'descent';
  const stageCopy = getStageCopy(
    locale,
    spreadType,
    stage,
    selectionCount,
    requiredSelections,
  );
  const progressWidth = getProgressWidth(stage, selectionCount, requiredSelections);
  const visibleCards = deck.length === 0 ? [] : getRibbonWindow(deck, centerIndex, 3);

  useEffect(() => {
    onChapterChange(stage);
  }, [onChapterChange, stage]);

  function stepRibbon(direction: 'prev' | 'next') {
    if (!questionReady || readingReady || deck.length === 0) {
      return;
    }

    const now = window.performance.now();

    if (now - lastStepAtRef.current < stepCooldownMs) {
      return;
    }

    lastStepAtRef.current = now;
    setHasInteracted(true);
    setCenterIndex((current) =>
      wrapIndex(current + (direction === 'next' ? 1 : -1), deck.length),
    );
  }

  function handleWheel(event: React.WheelEvent<HTMLDivElement>) {
    if (!questionReady || readingReady) {
      return;
    }

    const hasHorizontalIntent =
      Math.abs(event.deltaX) > Math.abs(event.deltaY) * 0.72 || event.shiftKey;

    if (!hasHorizontalIntent) {
      return;
    }

    event.preventDefault();

    const dominantDelta =
      event.shiftKey && Math.abs(event.deltaX) < 1
        ? event.deltaY
        : Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.deltaY;

    if (Math.abs(dominantDelta) < 8) {
      return;
    }

    stepRibbon(dominantDelta > 0 ? 'next' : 'prev');
  }

  function handleDragEnd(
    _: MouseEvent | TouchEvent | PointerEvent,
    info: { offset: { x: number }; velocity: { x: number } },
  ) {
    if (!questionReady || readingReady) {
      return;
    }

    const swipe = info.offset.x + info.velocity.x * 0.08;

    if (swipe <= -32) {
      stepRibbon('next');
    } else if (swipe >= 32) {
      stepRibbon('prev');
    }
  }

  function handleStageKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (!questionReady || readingReady || deck.length === 0) {
      return;
    }

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      stepRibbon('next');
    }

    if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      stepRibbon('prev');
    }
  }

  function handleCardSelect(deckIndex: number) {
    if (!questionReady || readingReady || isSubmitting) {
      return;
    }

    const card = deck[deckIndex];

    if (!card) {
      return;
    }

    setHasInteracted(true);

    setCenterIndex(deckIndex);
    setSelectedCards((current) => {
      if (current.find((item) => item.id === card.id) || current.length >= requiredSelections) {
        return current;
      }

      return [...current, card];
    });
  }

  return (
    <section className="ritual-stage-shell glass-panel rounded-[1.7rem] p-3 sm:rounded-[2.3rem] sm:p-5 lg:p-6">
      <div className="grid gap-5 lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start">
        <aside className="min-w-0 space-y-4">
          <div className="glass-panel-soft rounded-[1.25rem] p-4 sm:rounded-[1.7rem]">
            <p className="apple-eyebrow">
              {spreadType === 'single'
                ? messages.ritualStage.spreadSingle
                : messages.ritualStage.spreadThree}
            </p>
            <div className="mt-4 flex items-center justify-between gap-3">
              <div>
                <p className="apple-eyebrow text-[10px]">{messages.ritualStage.drawn}</p>
                <p className="mt-1 text-lg text-[var(--color-foreground)]">
                  {selectionCount} / {requiredSelections}
                </p>
              </div>
              <div className="h-2 w-24 overflow-hidden rounded-full bg-black/6">
                <motion.div
                  className="h-full rounded-full bg-[linear-gradient(90deg,_rgba(200,169,94,0.9),_rgba(143,120,214,0.9))]"
                  animate={{ width: progressWidth }}
                  transition={{
                    duration: progressMotionDuration,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              </div>
            </div>
          </div>

          <div className="glass-panel-soft rounded-[1.25rem] p-4 sm:rounded-[1.7rem]">
            <p className="apple-eyebrow">{stageCopy.eyebrow}</p>
            <h2 className="mt-3 text-[1.6rem] font-semibold leading-[1.04] tracking-[-0.025em] text-[var(--color-foreground)] sm:text-[1.95rem]">
              {stageCopy.title}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
              {stageCopy.body}
            </p>
            <p className="apple-eyebrow mt-4 text-[10px]">{stageCopy.cue}</p>
          </div>

          <div className="glass-panel-soft rounded-[1.25rem] p-4 sm:rounded-[1.7rem]">
            <p className="apple-eyebrow">{messages.ritualStage.yourQuestion}</p>
            <p className="mt-3 font-display text-[1.3rem] leading-tight text-[var(--color-foreground)] sm:text-[1.5rem]">
              {getQuestionExcerpt(
                question,
                questionReady,
                messages.drawFlow.questionNotReady,
              )}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
              {!questionReady
                ? messages.ritualStage.questionPending
                : stage === 'descent'
                  ? messages.ritualStage.questionDescent
                  : stage === 'shuffle'
                    ? locale === 'zh'
                      ? `继续转动牌带，再抽出 ${requiredSelections - selectionCount} 张牌。`
                      : `Keep turning and draw ${
                          requiredSelections - selectionCount
                        } more ${requiredSelections - selectionCount === 1 ? 'card' : 'cards'}.`
                    : spreadType === 'single'
                      ? messages.ritualStage.questionSealSingle
                      : messages.ritualStage.questionSealThree}
            </p>
            {!ritualStarted && questionReady ? (
              <p className="apple-eyebrow mt-3 text-[10px]">
                {messages.ritualStage.chamberAwake}
              </p>
            ) : null}
          </div>
        </aside>

        <div className="min-w-0 space-y-4">
          <div className="glass-panel-soft overflow-hidden rounded-[1.45rem] p-3 sm:rounded-[2rem] sm:p-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="apple-eyebrow">{messages.ritualStage.shufflingReel}</p>
                <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--color-muted)]">
                  {messages.ritualStage.shufflingDescription}
                </p>
              </div>

              <div className="rounded-full border border-[var(--color-border-soft)] bg-[var(--color-button-secondary-bg)] px-3 py-2 text-[11px] uppercase tracking-[0.28em] text-[var(--color-accent-soft)]">
                {messages.ritualStage.focus} {deck.length === 0 ? 0 : centerIndex + 1}
              </div>
            </div>

            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={reducedMotion ? 0.02 : touchOptimizedMotion ? 0.05 : 0.08}
              dragMomentum={false}
              onDragEnd={handleDragEnd}
              onWheel={handleWheel}
              onKeyDown={handleStageKeyDown}
              tabIndex={0}
              style={{ touchAction: questionReady ? 'pan-y pinch-zoom' : 'auto' }}
              className="ritual-ribbon-viewport relative mt-5 rounded-[1.25rem] px-2 py-4 outline-none sm:rounded-[1.65rem] sm:px-4 sm:py-6"
            >
              <div className={`pointer-events-none absolute inset-x-0 top-0 h-24 -translate-y-1/3 bg-[radial-gradient(circle,_rgba(200,169,94,0.14),_transparent_72%)] ${touchOptimizedMotion || reducedMotion ? '' : 'blur-2xl'}`} />
              <div className="relative flex h-[13rem] items-center justify-center overflow-hidden sm:h-[15rem]">
                <div className="ritual-ribbon-fade-left pointer-events-none absolute inset-y-0 left-0 w-24" />
                <div className="ritual-ribbon-fade-right pointer-events-none absolute inset-y-0 right-0 w-24" />
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-[12rem] w-[8.5rem] -translate-x-1/2 -translate-y-1/2 rounded-[1.4rem] border border-[rgba(188,149,80,0.16)] bg-[radial-gradient(circle,_rgba(200,169,94,0.12),_transparent_72%)] shadow-[0_0_70px_rgba(200,169,94,0.08)]" />

                {visibleCards.map(({ card, deckIndex, offset }) => (
                  <motion.div
                    key={`${card.id}-${deckIndex}`}
                    className="absolute left-1/2 top-1/2"
                    animate={{
                      x: offset * (touchOptimizedMotion ? 52 : 58),
                      y: Math.abs(offset) * 5,
                    }}
                    transition={{
                      duration: ribbonMotionDuration,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ translateX: '-50%', translateY: '-50%' }}
                  >
                    <DeckBack
                      locale={locale}
                      card={card}
                      distance={Math.abs(offset)}
                      selected={selectedCards.some((item) => item.id === card.id)}
                      disabled={!questionReady || readingReady || isSubmitting}
                      reducedMotion={reducedMotion}
                      touchOptimizedMotion={touchOptimizedMotion}
                      onSelect={() => handleCardSelect(deckIndex)}
                    />
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto] md:items-start">
              <div
                className={`ritual-selection-tray grid gap-3 ${
                  spreadType === 'single'
                    ? 'max-w-[8rem] grid-cols-1'
                    : 'grid-flow-col auto-cols-[7.4rem] sm:grid-flow-row sm:auto-cols-auto sm:grid-cols-3'
                }`}
              >
                {slotLabels.map((label, index) => (
                  <SelectedTrayCard
                    key={label}
                    locale={locale}
                    label={label}
                    filled={Boolean(selectedCards[index])}
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 gap-2 md:flex md:flex-col">
                <button
                  type="button"
                  onClick={() => stepRibbon('prev')}
                  disabled={!questionReady || readingReady}
                  className="apple-button-secondary rounded-full px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {messages.ritualStage.back}
                </button>
                <button
                  type="button"
                  onClick={() => stepRibbon('next')}
                  disabled={!questionReady || readingReady}
                  className="apple-button-secondary rounded-full px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {messages.ritualStage.next}
                </button>
              </div>
            </div>
          </div>

          <div className="ritual-action-shell glass-panel rounded-[1.35rem] p-4 sm:rounded-[1.8rem]">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="apple-eyebrow">{stageCopy.eyebrow}</p>
                <p className="mt-2 text-sm leading-7 text-[var(--color-muted)]">
                  {!questionReady
                    ? messages.ritualStage.questionPending
                    : readingReady
                      ? locale === 'zh'
                        ? '卡牌已经翻开，揭示区正在下方等你。'
                        : 'The cards have turned. The reveal is already waiting below.'
                      : canConfirm
                        ? spreadType === 'single'
                          ? messages.ritualStage.questionSealSingle
                          : messages.ritualStage.questionSealThree
                        : locale === 'zh'
                          ? `继续转动牌带，再抽出 ${requiredSelections - selectionCount} 张牌。`
                          : `Keep turning the ribbon and draw ${
                              requiredSelections - selectionCount
                            } more ${requiredSelections - selectionCount === 1 ? 'card' : 'cards'}.`}
                </p>
              </div>

              <div className="grid gap-3 sm:flex sm:flex-wrap sm:items-center">
                <Link
                  href="/cards"
                  className="apple-button-secondary inline-flex justify-center rounded-full px-4 py-3 text-sm"
                >
                  {messages.drawFlow.exploreCardsFirst}
                </Link>
                <button
                  type="button"
                  onClick={() => onSealDraw(selectedCards.map((card) => card.id))}
                  disabled={!questionReady || !canConfirm || isSubmitting || readingReady}
                  className="apple-button-primary inline-flex justify-center rounded-full px-5 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-45"
                >
                  {readingReady
                    ? locale === 'zh'
                      ? '卡牌已翻开'
                      : 'Cards turned'
                    : isSubmitting
                      ? locale === 'zh'
                        ? '正在翻牌...'
                        : 'Turning the cards...'
                      : spreadType === 'single'
                        ? locale === 'zh'
                          ? '翻开这张牌'
                          : 'Turn the chosen card'
                        : locale === 'zh'
                          ? '翻开这组三张牌'
                          : 'Turn the chosen cards'}
                </button>
              </div>
            </div>

            {error ? (
              <p className="mt-4 text-sm leading-7 text-rose-600">{error}</p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
