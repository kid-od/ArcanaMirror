'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'motion/react';
import { useLocale } from '@/src/i18n/locale-provider';
import { useTheme } from '@/src/theme/theme-provider';

export function SiteHeader() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const { locale, setLocale, isSwitching, messages } = useLocale();
  const { theme, setTheme } = useTheme();
  const links = [
    { href: '/', label: messages.header.links.home },
    { href: '/draw/single', label: messages.header.links.single },
    { href: '/draw/three', label: messages.header.links.three },
    { href: '/cards', label: messages.header.links.cards },
    { href: '/about', label: messages.header.links.about },
  ];

  return (
    <header className="site-header-glass sticky top-0 z-30">
      <div className="mx-auto flex w-full max-w-7xl px-4 py-3 sm:px-6 sm:py-4 lg:px-8">
        <div className="site-header-panel glass-panel glass-panel-strong flex min-h-[4.1rem] w-full flex-wrap items-center justify-between gap-3 rounded-[1.25rem] px-3 py-2.5 sm:min-h-[4.75rem] sm:gap-4 sm:rounded-[1.5rem] sm:px-5 sm:py-3">
          <Link href="/" className="group flex items-center gap-3">
            <span className="site-mark inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-command-soft)] text-xs font-semibold tracking-[0.2em] text-[var(--color-command-strong)] transition-transform duration-500 group-hover:-translate-y-0.5 sm:h-11 sm:w-11 sm:text-sm">
              AM
            </span>
            <div>
              <p className="text-base font-semibold tracking-[-0.025em] text-[var(--color-command-strong)] sm:text-xl">
                {messages.header.wordmark}
              </p>
              <p className="text-[9px] font-semibold uppercase tracking-[0.24em] text-[var(--color-muted)] sm:text-[10px] sm:tracking-[0.28em]">
                {messages.header.tagline}
              </p>
            </div>
          </Link>

          <div className="flex flex-wrap items-center justify-end gap-2 sm:gap-3">
            <nav className="hidden items-center gap-2 rounded-full bg-[var(--color-surface-low)] p-1 md:flex">
              {links.map((link) => {
                const active =
                  link.href === '/'
                    ? pathname === link.href
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    data-active={active}
                    aria-current={active ? 'page' : undefined}
                    className="site-nav-link apple-chip relative isolate overflow-hidden rounded-full px-4 py-2 text-sm"
                  >
                    {active ? (
                      <motion.span
                        layoutId="desktop-active-route"
                        className="site-nav-link__active"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 360, damping: 34 }
                        }
                      />
                    ) : null}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div
              aria-label={messages.header.themeLabel}
              className="flex items-center gap-1 rounded-full bg-[var(--color-surface-low)] p-1"
            >
              <button
                type="button"
                data-active={theme === 'light'}
                aria-pressed={theme === 'light'}
                onClick={() => setTheme('light')}
                className="apple-chip rounded-full px-2.5 py-2 text-xs sm:px-3 sm:text-sm"
              >
                {messages.header.themeLight}
              </button>
              <button
                type="button"
                data-active={theme === 'dark'}
                aria-pressed={theme === 'dark'}
                onClick={() => setTheme('dark')}
                className="apple-chip rounded-full px-2.5 py-2 text-xs sm:px-3 sm:text-sm"
              >
                {messages.header.themeDark}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setLocale(locale === 'zh' ? 'en' : 'zh')}
              disabled={isSwitching}
              aria-label={messages.header.localeLabel}
              className="apple-button-secondary inline-flex min-w-[3.8rem] justify-center rounded-full px-3 py-2 text-xs disabled:cursor-not-allowed disabled:opacity-60 sm:min-w-[4.5rem] sm:px-4 sm:text-sm"
            >
              {messages.header.localeButton}
            </button>
          </div>
        </div>
      </div>

      <div className="mobile-nav-ribbon mx-auto flex w-full max-w-7xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6 md:hidden lg:px-8">
        {links.map((link) => {
          const active =
            link.href === '/'
              ? pathname === link.href
              : pathname.startsWith(link.href);

          return (
            <Link
              key={link.href}
              href={link.href}
              data-active={active}
              aria-current={active ? 'page' : undefined}
              className="site-nav-link apple-chip relative isolate shrink-0 overflow-hidden rounded-full px-4 py-2 text-xs"
            >
              {active ? (
                <motion.span
                  layoutId="mobile-active-route"
                  className="site-nav-link__active"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 360, damping: 34 }
                  }
                />
              ) : null}
              <span className="relative z-10">{link.label}</span>
            </Link>
          );
        })}
      </div>
    </header>
  );
}
