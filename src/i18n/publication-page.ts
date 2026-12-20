import { getEmDashCollection } from 'emdash';

export async function publicationPage(locale: string, cursor?: string) {
	const result = await getEmDashCollection('publications', {
		locale,
		limit: 24,
		...(cursor ? { cursor } : {}),
	});
	if (result.error) throw result.error;
	return result;
}
