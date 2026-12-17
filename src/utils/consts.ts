import { getSiteSettings } from 'emdash';

export async function getSite() {
	const settings = await getSiteSettings();
	return {
		...settings,
		title: settings.title ?? 'Launchpad',
		description: settings.tagline ?? 'A modern Astro scaffolding for agencies and studios.',
		timezone: settings.timezone ?? 'UTC',
	};
}
