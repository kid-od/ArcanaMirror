import Link from 'next/link';
import { getRequestLocale } from '@/src/i18n/locale';
import { getMessages } from '@/src/i18n/messages';

export async function SiteFooter() {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);
  const footerLinks = [
    { href: '/about', label: messages.footer.links.about },
    { href: '/about#privacy', label: messages.footer.links.privacy },
    { href: '/about#disclaimer', label: messages.footer.links.disclaimer },
  ];

  return (
    <footer className="pb-8 pt-2">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 sm:px-6 lg:px-8">
        <div className="site-footer-panel glass-panel-soft flex flex-col gap-4 rounded-[1.5rem] px-6 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xl font-extrabold tracking-[-0.04em] text-[var(--color-command-strong)]">
              Arcana Mirror
            </p>
            <p className="mt-2 max-w-xl text-sm leading-7 text-[var(--color-muted)]">
              {messages.footer.description}
            </p>
          </div>

          <nav className="flex flex-wrap gap-4 text-sm text-[var(--color-muted)]">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[var(--color-foreground)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="px-2 text-xs leading-5 text-[var(--color-muted)]">
          {messages.footer.note}
        </p>
      </div>
    </footer>
  );
}
