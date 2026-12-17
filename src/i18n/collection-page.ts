import { getEmDashCollection, getSiteSetting, getTaxonomyDefs, getTaxonomyTerms, type TaxonomyTerm } from 'emdash';

function flattenTerms(terms: TaxonomyTerm[], depth = 0): { slug: string; label: string; depth: number }[] {
	return terms.flatMap((term) => [
		{ slug: term.slug, label: term.label, depth },
		...flattenTerms(term.children, depth + 1),
	]);
}

export async function collectionPage<T extends 'posts' | 'projects'>(
	collection: T,
	locale: string,
	searchParams: URLSearchParams,
) {
	const rawPage = searchParams.get('page');
	const page = rawPage === null ? 1 : Number(rawPage);
	if (!Number.isSafeInteger(page) || page < 1) return null;
	const limit = await getSiteSetting('postsPerPage') ?? 12;
	if (!Number.isSafeInteger(limit) || limit < 1 || limit > 100) throw new Error('Invalid EmDash postsPerPage setting');
	const offset = (page - 1) * limit;
	if (!Number.isSafeInteger(offset)) return null;

	const definitions = (await getTaxonomyDefs({ locale })).filter((def) => def.collections.includes(collection));
	const filters = await Promise.all(definitions.map(async (definition) => {
		const terms = await getTaxonomyTerms(definition.name, { locale, includeCounts: false });
		return { name: definition.name, label: definition.label, terms: flattenTerms(terms) };
	}));
	const where: Record<string, string> = Object.create(null);
	for (const [key, value] of searchParams) {
		if (!key.startsWith('tax[')) continue;
		const filter = filters.find((item) => key === `tax[${item.name}]`);
		if (!filter || searchParams.getAll(key).length !== 1) return null;
		if (!value) continue;
		if (!filter.terms.some((term) => term.slug === value)) return null;
		if (filter.name === 'byline') throw new Error('EmDash reserves the "byline" filter; rename this taxonomy to filter by it.');
		where[filter.name] = value;
	}

	const result = await getEmDashCollection(collection, {
		locale,
		where,
		orderBy: { publication_date: 'desc' },
		limit,
		offset,
	});
	if (result.error) throw result.error;
	return { ...result, page, filters, selectedFilters: where };
}
