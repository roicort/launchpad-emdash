import { getEmDashCollection, type BylineSummary } from 'emdash';

export async function teamBylines(locale: string): Promise<BylineSummary[]> {
	const bylines = new Map<string, BylineSummary>();
	let cursor: string | undefined;
	do {
		const result = await getEmDashCollection('posts', { locale, limit: 100, cursor });
		if (result.error) throw result.error;
		for (const post of result.entries) {
			for (const { byline } of post.data.bylines ?? []) {
				bylines.set(byline.translationGroup ?? byline.id, byline);
			}
		}
		cursor = result.nextCursor;
	} while (cursor);
	return [...bylines.values()];
}
