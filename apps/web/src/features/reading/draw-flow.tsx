'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useRef, useState, useTransition } from 'react';
import { useLocale } from '@/src/i18n/locale-provider';
import {
  CardSummary,
  createSingleReading,
  createThreeReading,
  getCards,
  ReadingResponse,
} from '@/src/lib/tarot-api';
import { RevealSequence } from './reveal-sequence';
import { RitualCarouselStage, RitualChapter } from './ritual-scroll-stage';

const RitualGestureModal = dynamic(
  () =>
    import('./ritual-gesture-modal').then((module) => module.RitualGestureModal),
  { ssr: false },
);

type DrawFlowProps = {
  spreadType: 'single' | 'three';
  title: string;
  description: string;
  prompts: readonly string[];
};

const chapters: RitualChapter[] = [
  'question',
  'descent',
  'shuffle',
  'seal',
  'reveal',
];

export function DrawFlow({
  spreadType,
  title,
  description,
  prompts,
}: DrawFlowProps) {
  const router = useRouter();
  const prefersReducedMotion = useReducedMotion();
  const { locale, messages } = useLocale();
  const questionSectionRef = useRef<HTMLElement>(null);
  const ritualSectionRef = useRef<HTMLElement>(null);
  const revealSectionRef = useRef<HTMLElement>(null);
  const [question, setQuestion] = useState('');
  const [activeChapter, setActiveChapter] = useState<RitualChapter>('question');
  const [ritualStarted, setRitualStarted] = useState(false);
  const [canConfirm, setCanConfirm] = useState(false);
  const [error, setError] = useState('');
  const [gestureNotice, setGestureNotice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeckLoading, setIsDeckLoading] = useState(false);
  const [reading, setReading] = useState<ReadingResponse | null>(null);
  const [ritualCards, setRitualCards] = useState<CardSummary[]>([]);
  const [gestureModalOpen, setGestureModalOpen] = useState(false);
  const [fallbackActive, setFallbackActive] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [isNavigating, startNavigation] = useTransition();
  const questionReady = question.trim().length >= 3;
  const readingReady = reading !== null;
  const reducedMotion = Boolean(prefersReducedMotion);
  const chapterLabels: Record<RitualChapter, string> = messages.drawFlow.chapters;
  const deckSeed = `${spreadType}:${resetKey}:${question.trim() || 'blank'}`;
  const shouldRenderFallbackFlow = fallbackActive || isSubmitting || readingReady;

  const openReading = useCallback(
    (readingId: string) => {
      startNavigation(() => {
        router.push(`/reading/${readingId}`);
      });
    },
    [router],
  );

  const resetRitualState = useCallback(
    (scrollToQuestion: boolean) => {
      setActiveChapter('question');
      setRitualStarted(false);
      setCanConfirm(false);
      setReading(null);
      setError('');
      setGestureNotice('');
      setGestureModalOpen(false);
      setFallbackActive(false);
      setResetKey((current) => current + 1);

      if (scrollToQuestion) {
        questionSectionRef.current?.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      }
    },
    [reducedMotion],
  );

  const handleStageChange = useCallback(
    (chapter: Exclude<RitualChapter, 'question' | 'reveal'>) => {
      if (readingReady) {
        return;
      }

      setRitualStarted(true);
      setActiveChapter(chapter);
      setCanConfirm(chapter === 'seal');
      setError('');
    },
    [readingReady],
  );

  const createReadingRequest = useCallback(
    async (selectedCardIds: string[]) => {
      return spreadType === 'single'
        ? createSingleReading(question.trim(), locale, selectedCardIds)
        : createThreeReading(question.trim(), locale, selectedCardIds);
    },
    [locale, question, spreadType],
  );

  const ensureRitualCardsLoaded = useCallback(async () => {
    if (ritualCards.length > 0) {
      return ritualCards;
    }

    setIsDeckLoading(true);

    try {
      const response = await getCards(locale);

      if (response.items.length === 0) {
        throw new Error(messages.drawFlow.errors.deckUnavailable);
      }

      setRitualCards(response.items);
      return response.items;
    } catch (loadError) {
      if (loadError instanceof Error) {
        throw loadError;
      }

      throw new Error(messages.drawFlow.errors.deckUnavailable);
    } finally {
      setIsDeckLoading(false);
    }
  }, [locale, messages.drawFlow.errors.deckUnavailable, ritualCards]);

  const activateFallback = useCallback(
    (
      reason:
        | 'unsupported'
        | 'permission-denied'
        | 'tracking-lost'
        | 'manual'
        | 'initialization-failed',
    ) => {
      setGestureModalOpen(false);
      setFallbackActive(true);
      setRitualStarted(true);
      setActiveChapter('descent');
      setCanConfirm(false);
      setReading(null);
      setError('');
      setGestureNotice(messages.drawFlow.gesture.fallbackReasons[reason]);

      window.requestAnimationFrame(() => {
        ritualSectionRef.current?.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    },
    [messages.drawFlow.gesture.fallbackReasons, reducedMotion],
  );

  async function handleSealDraw(selectedCardIds: string[]) {
    if (!questionReady) {
      setError(messages.drawFlow.errors.questionRequired);
      return;
    }

    if (!canConfirm || isSubmitting || readingReady) {
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const response = await createReadingRequest(selectedCardIds);

      setReading(response);
      setActiveChapter('reveal');
      setCanConfirm(true);
      window.requestAnimationFrame(() => {
        revealSectionRef.current?.scrollIntoView({
          behavior: reducedMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    } catch (submissionError) {
      const message =
        submissionError instanceof Error
          ? submissionError.message
          : messages.drawFlow.errors.readingUnavailable;

      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleQuestionChange(nextQuestion: string) {
    if (
      nextQuestion !== question &&
      (ritualStarted ||
        readingReady ||
        error ||
        canConfirm ||
        activeChapter !== 'question' ||
        gestureModalOpen ||
        fallbackActive ||
        gestureNotice)
    ) {
      resetRitualState(false);
    } else {
      setError('');
      setReading(null);
    }

    setQuestion(nextQuestion);
  }

  function handlePromptSelect(prompt: string) {
    setQuestion(prompt);
    resetRitualState(true);
  }

  async function handleBeginRitual() {
    if (!questionReady) {
      setError(messages.drawFlow.errors.questionRequired);
      return;
    }

    setError('');
    setGestureNotice('');
    setFallbackActive(false);
    setReading(null);
    setCanConfirm(false);
    setRitualStarted(false);
    setActiveChapter('descent');
    setResetKey((current) => current + 1);

    try {
      await ensureRitualCardsLoaded();
      setGestureModalOpen(true);
    } catch (loadError) {
      const message =
        loadError instanceof Error
          ? loadError.message
          : messages.drawFlow.errors.deckUnavailable;

      setError(message);
    }
  }

  return (
    <div className="space-y-7 sm:space-y-10 lg:space-y-12">
      <section
        ref={questionSectionRef}
        data-ritual-stage="question"
        style={{ scrollMarginTop: 'calc(var(--site-header-height) + 1rem)' }}
        className="draw-question-panel glass-panel-soft hero-gradient rounded-[1.7rem] p-4 sm:rounded-[2.4rem] sm:p-5 md:p-6 lg:p-7"
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:items-start">
          <div className="draw-question-intro order-2 flex min-w-0 h-full flex-col lg:order-1">
            <p className="apple-eyebrow">{messages.drawFlow.ritualFlow}</p>
            <h1 className="page-title mt-4 text-[var(--color-foreground)]">
              {title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-[var(--color-muted)]">
              {description}
            </p>

            <div className="ritual-step-pills mt-6 flex gap-2 overflow-x-auto rounded-full border border-[var(--color-border-soft)] bg-[var(--color-chip-bg)] p-1 sm:flex-wrap">
              {chapters.map((chapter, index) => {
                const active = chapters.indexOf(activeChapter) >= index;

                return (
                  <div
                    key={chapter}
                    data-active={active}
                    className="apple-chip shrink-0 rounded-full px-3 py-2 text-[10px] uppercase tracking-[0.24em] sm:px-4 sm:text-xs sm:tracking-[0.3em]"
                  >
                    {chapterLabels[chapter]}
                  </div>
                );
              })}
            </div>

            <div className="rounded-[1.35rem] bg-[var(--color-surface-lowest)] mt-7 p-4 shadow-[var(--shadow-soft)] sm:mt-9 sm:rounded-[1.8rem] sm:p-5">
              <p className="apple-eyebrow">{messages.drawFlow.supportEyebrow}</p>
              <h2 className="mt-3 text-[1.65rem] font-semibold leading-[1.05] tracking-[-0.04em] text-[var(--color-foreground)] sm:text-[2rem]">
                {messages.drawFlow.supportTitle}
              </h2>

              <div className="mt-5 space-y-3">
                {messages.drawFlow.supportItems.map((item, index) => (
                  <article
                    key={item.title}
                    className="rounded-[1.1rem] border border-[var(--color-border-soft)] bg-[var(--color-button-secondary-bg)] px-4 py-4 sm:rounded-[1.35rem]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--color-border-soft)] bg-[var(--color-panel-highlight)] text-xs tracking-[0.25em] text-[var(--color-accent-soft)]">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="text-sm font-medium text-[var(--color-foreground)]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-[var(--color-muted)]">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div
            data-ready={questionReady}
            className="draw-question-form order-1 min-w-0 rounded-[1.45rem] bg-[var(--color-surface-lowest)] p-4 shadow-[var(--shadow-soft)] sm:rounded-[1.9rem] sm:p-5 lg:order-2"
          >
            <p className="apple-eyebrow">{messages.drawFlow.stepOne}</p>
            <h2 className="mt-3 text-[1.85rem] font-semibold leading-tight tracking-[-0.025em] text-[var(--color-foreground)] sm:text-[2.2rem]">
              {messages.drawFlow.stepTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
              {messages.drawFlow.stepDescription}
            </p>

            <label className="mt-5 block">
              <span className="sr-only">{messages.drawFlow.questionLabel}</span>
              <textarea
                value={question}
                onChange={(event) => handleQuestionChange(event.target.value)}
                rows={5}
                aria-describedby="ritual-question-status"
                placeholder={messages.drawFlow.questionPlaceholder}
                className="apple-input min-h-[9.5rem] w-full rounded-[1.2rem] px-4 py-4 text-base sm:rounded-[1.45rem] sm:px-5"
              />
            </label>

            <div className="ritual-prompt-row mt-4 flex gap-3 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {prompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handlePromptSelect(prompt)}
                  className="apple-chip shrink-0 rounded-full px-4 py-2 text-left text-sm sm:shrink"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
              <motion.button
                type="button"
                onClick={handleBeginRitual}
                disabled={!questionReady || isDeckLoading}
                data-ready={questionReady && !isDeckLoading}
                whileTap={reducedMotion ? undefined : { scale: 0.975 }}
                className="ritual-begin-button apple-button-primary inline-flex justify-center rounded-full px-6 py-3 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-45"
              >
                {isDeckLoading
                  ? messages.drawFlow.gesture.loadingDeck
                  : messages.drawFlow.beginRitual}
              </motion.button>
              <Link
                href="/cards"
                className="apple-button-secondary inline-flex justify-center rounded-full px-5 py-3 text-sm"
              >
                {messages.drawFlow.exploreCardsFirst}
              </Link>
            </div>

            <p
              id="ritual-question-status"
              aria-live="polite"
              className="mt-3 text-sm leading-7 text-[var(--color-muted)]"
            >
              {questionReady
                ? messages.drawFlow.questionReady
                : messages.drawFlow.questionNotReady}
            </p>

            {gestureNotice ? (
              <div className="mt-4 rounded-[1.15rem] border border-white/10 bg-black/10 px-4 py-3 text-sm leading-7 text-[var(--color-muted)]">
                {gestureNotice}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {gestureModalOpen && ritualCards.length > 0 ? (
        <RitualGestureModal
          locale={locale}
          spreadType={spreadType}
          question={question}
          cards={ritualCards}
          deckSeed={deckSeed}
          onClose={() => {
            setGestureModalOpen(false);
            setActiveChapter('question');
          }}
          onFallback={activateFallback}
          onCreateReading={createReadingRequest}
          onOpenReading={openReading}
        />
      ) : null}

      {shouldRenderFallbackFlow ? (
        <>
          <section
            ref={ritualSectionRef}
            style={{ scrollMarginTop: 'calc(var(--site-header-height) + 1rem)' }}
          >
            <RitualCarouselStage
              key={deckSeed}
              locale={locale}
              spreadType={spreadType}
              question={question}
              questionReady={questionReady}
              ritualStarted={ritualStarted}
              cards={ritualCards}
              deckSeed={deckSeed}
              canConfirm={canConfirm}
              readingReady={readingReady}
              isSubmitting={isSubmitting}
              error={error}
              onSealDraw={handleSealDraw}
              onChapterChange={handleStageChange}
            />
          </section>

          <section
            ref={revealSectionRef}
            data-ritual-stage="reveal"
            style={{ scrollMarginTop: 'calc(var(--site-header-height) + 1rem)' }}
          >
            <RevealSequence
              locale={locale}
              spreadType={spreadType}
              reading={reading}
              isNavigating={isNavigating}
              onOpenReading={() => {
                if (!reading) {
                  return;
                }

                openReading(reading.id);
              }}
            />
          </section>
        </>
      ) : null}
    </div>
  );
}
