import type { Metadata } from 'next';
import './globals.css';
import { SiteFrame } from '@/src/components/site-frame';
import { LocaleProvider } from '@/src/i18n/locale-provider';
import { getRequestLocale } from '@/src/i18n/locale';
import { toDocumentLang } from '@/src/i18n/shared';
import { ThemeProvider } from '@/src/theme/theme-provider';
import { getRequestTheme } from '@/src/theme/theme';

export const metadata: Metadata = {
  title: {
    default: 'Arcana Mirror',
    template: '%s | Arcana Mirror',
  },
  description:
    'Arcana Mirror is a quiet tarot experience for honest questions, ritual-paced drawing, and grounded symbolic interpretation. Arcana Mirror 用仪式化抽牌与有边界的象征解读，陪你更诚实地看见问题。',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();
  const theme = await getRequestTheme();

  return (
    <html
      lang={toDocumentLang(locale)}
      data-theme={theme}
      className="h-full antialiased"
      suppressHydrationWarning
      style={{ colorScheme: theme }}
    >
      <body className="min-h-full">
        <ThemeProvider initialTheme={theme}>
          <LocaleProvider key={locale} initialLocale={locale}>
            <SiteFrame>{children}</SiteFrame>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
