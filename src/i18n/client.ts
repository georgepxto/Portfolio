import { localeFromPath, localeInfo, type Locale } from './locales';

export const pageLocale = (): Locale => localeFromPath(location.pathname);

export const pageLang = () => localeInfo[pageLocale()].lang;
