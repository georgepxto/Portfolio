export const locales = ['pt', 'en'] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'pt';

export const localeInfo: Record<Locale, { lang: string; og: string; short: string; name: string }> = {
  pt: { lang: 'pt-BR', og: 'pt_BR', short: 'PT', name: 'Português' },
  en: { lang: 'en', og: 'en_US', short: 'EN', name: 'English' },
};

const prefix: Record<Locale, string> = { pt: '', en: '/en' };
const componentsSegment: Record<Locale, string> = { pt: 'componentes', en: 'components' };
const projectSegment: Record<Locale, string> = { pt: 'trabalhos', en: 'work' };

export const homePath = (locale: Locale) => `${prefix[locale]}/`;
export const componentsPath = (locale: Locale) => `${prefix[locale]}/${componentsSegment[locale]}/`;
export const projectPath = (locale: Locale, slug: string) => `${prefix[locale]}/${projectSegment[locale]}/${slug}/`;

export const localeFromPath = (pathname: string): Locale => (/^\/en(\/|$)/.test(pathname) ? 'en' : 'pt');

const stripLocale = (pathname: string) => pathname.replace(/^\/en(?=\/|$)/, '') || '/';

export const isHomePath = (pathname: string) => /^\/(en\/?)?$/.test(pathname);

export const projectSlugFromPath = (pathname: string) => {
  const locale = localeFromPath(pathname);
  const match = stripLocale(pathname).match(new RegExp(`^/${projectSegment[locale]}/([^/]+)/?$`));
  return match?.[1];
};

export const translatePath = (pathname: string, target: Locale) => {
  const locale = localeFromPath(pathname);
  const rest = stripLocale(pathname);
  if (rest.replace(/\/$/, '') === `/${componentsSegment[locale]}`) return componentsPath(target);
  const slug = projectSlugFromPath(pathname);
  if (slug) return projectPath(target, slug);
  return homePath(target);
};
