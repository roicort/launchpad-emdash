import type { BylineSummary } from 'emdash';

interface Labels {
	website: string;
	yes: string;
	no: string;
}

export function bylineFields(
	byline: Pick<BylineSummary, 'websiteUrl' | 'customFields'>,
	labels: Labels,
	locale: string,
) {
	const customFields = Object.entries(byline.customFields ?? {}).flatMap(([slug, value]) => {
		if (value === null || (typeof value === 'string' && !value.trim())) return [];
		const label = slug.replaceAll('_', ' ').replace(/^./, (letter) => letter.toLocaleUpperCase(locale));
		return [{ label, value: typeof value === 'boolean' ? labels[value ? 'yes' : 'no'] : String(value) }];
	});
	const fields = [
		...(byline.websiteUrl ? [{ label: labels.website, value: byline.websiteUrl }] : []),
		...customFields,
	];

	return fields.map((field) => {
		const value = field.value.trim();
		const url = URL.canParse(value) ? new URL(value) : undefined;
		return { ...field, value, href: url && ['http:', 'https:'].includes(url.protocol) ? url.href : undefined };
	});
}
