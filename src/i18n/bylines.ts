import { getBylineBySlug, getEmDashCollection } from 'emdash';
import { getRelativeLocaleUrl } from 'astro:i18n';
import { languages } from './ui';

export async function bylineProfile(slug: string, locale: string) {
	const byline = await getBylineBySlug(slug, { locale });
	if (!byline) return undefined;

	const group = byline.translationGroup ?? byline.id;
	const [result, variants] = await Promise.all([
		getEmDashCollection('posts', {
			locale,
			where: { byline: group },
			orderBy: { publication_date: 'desc' },
			limit: 5,
		}),
		Promise.all(languages.map(async ({ code }) => ({
			locale: code,
			byline: await getBylineBySlug(slug, { locale: code }),
		}))),
	]);
	if (result.error) throw result.error;

	const contentTranslations = variants.flatMap(({ locale: code, byline: variant }) =>
		variant && variant.locale === code && (variant.translationGroup ?? variant.id) === group
			? [{ locale: code, href: getRelativeLocaleUrl(code, `authors/${encodeURIComponent(variant.slug)}`) }]
			: [],
	);
	return {
		byline,
		posts: result.entries,
		contentTranslations,
		fallbackLocale: byline.locale === locale ? undefined : byline.locale,
	};
}
