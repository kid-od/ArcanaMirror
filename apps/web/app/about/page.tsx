import { SectionHeading } from '@/src/components/section-heading';
import { getRequestLocale } from '@/src/i18n/locale';
import { getMessages } from '@/src/i18n/messages';

export const metadata = {
  title: 'About',
};

export default async function AboutPage() {
  const locale = await getRequestLocale();
  const messages = getMessages(locale);

  return (
    <div className="space-y-10">
      <section className="glass-panel rounded-[2.3rem] p-6 md:p-8">
        <SectionHeading
          eyebrow={messages.about.eyebrow}
          title={messages.about.title}
          description={messages.about.description}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {messages.about.notes.map((note) => (
          <article
            key={note.title}
            className="glass-panel glass-panel-strong rounded-[2rem] p-6"
          >
            <p className="apple-eyebrow">{note.eyebrow}</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-[var(--color-foreground)]">
              {note.title}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--color-muted)]">
              {note.body}
            </p>
          </article>
        ))}
      </section>

      <section
        id="privacy"
        className="glass-panel rounded-[2.3rem] p-6 md:p-8"
      >
        <p className="apple-eyebrow">{messages.about.privacyEyebrow}</p>
        <h2 className="section-title mt-4 text-[var(--color-foreground)]">
          {messages.about.privacyTitle}
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--color-muted)]">
          {messages.about.privacyBody}
        </p>
      </section>

      <section
        id="disclaimer"
        className="glass-panel rounded-[2.3rem] p-6 md:p-8"
      >
        <p className="apple-eyebrow">{messages.about.disclaimerEyebrow}</p>
        <h2 className="section-title mt-4 text-[var(--color-foreground)]">
          {messages.about.disclaimerTitle}
        </h2>
        <p className="mt-4 max-w-3xl text-sm leading-7 text-[var(--color-muted)]">
          {messages.about.disclaimerBody}
        </p>
      </section>
    </div>
  );
}
