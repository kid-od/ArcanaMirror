import { cookies } from 'next/headers';
import { THEME_COOKIE_NAME, normalizeTheme } from './shared';

export async function getRequestTheme() {
  const cookieStore = await cookies();

  return normalizeTheme(cookieStore.get(THEME_COOKIE_NAME)?.value);
}
