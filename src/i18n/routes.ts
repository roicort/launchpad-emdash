import { getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLanguage, languages, type Language } from './ui';

const translatedPages = new Set(['', 'about', 'team', 'projects', 'blog', 'publications']);

export function translatedPage(pathname: string): string | undefined {
	const base = import.meta.env.BASE_URL.replace(/\/$/, '');
	const path = pathname === base ? '/' : pathname.startsWith(`${base}/`) ? pathname.slice(base.length) : pathname;
	const segments = path.replace(/^\/|\/$/g, '').split('/');
	if (languages.some(({ code }) => code !== defaultLanguage && code === segments[0])) segments.shift();
	const page = segments.join('/');
	return translatedPages.has(page) ? page : undefined;
}

export function pageUrl(lang: Language, page = ''): string {
	return getRelativeLocaleUrl(lang, page);
}
