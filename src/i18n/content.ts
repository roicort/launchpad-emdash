import { getRelativeLocaleUrl } from 'astro:i18n';
import { getTranslations } from 'emdash';
import { languages } from './ui';

export interface ContentTranslation {
	locale: string;
	href: string;
}

export async function contentTranslations(collection: 'pages' | 'posts' | 'projects' | 'publications', id: string): Promise<ContentTranslation[]> {
	const { translations, error } = await getTranslations(collection, id);
	if (error) throw error;
	return translations
		.filter((translation): translation is typeof translation & { slug: string } =>
			translation.status === 'published' &&
			translation.slug !== null &&
			languages.some(({ code }) => code === translation.locale),
		)
		.map((translation) => ({
			locale: translation.locale,
			href: getRelativeLocaleUrl(
				translation.locale,
				collection === 'pages'
					? encodeURIComponent(translation.slug)
					: `${collection === 'posts' ? 'blog' : collection}/${encodeURIComponent(translation.slug)}`,
			),
		}));
}
