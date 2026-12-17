import { format } from 'date-fns';
import { enUS, es, fr, pt, ru, zhCN } from 'date-fns/locale';
import { tz } from '@date-fns/tz';
import type { Language } from './ui';

const locales = { en: enUS, es, pt, fr, ru, zh: zhCN } satisfies Record<Language, typeof enUS>;

export function formatSiteDate(date: Date, language: Language, options: { dateFormat?: string; timezone?: string }) {
	if (!options.dateFormat?.trim()) {
		return date.toLocaleDateString(language, {
			year: 'numeric',
			month: 'short',
			day: 'numeric',
			timeZone: options.timezone || undefined,
		});
	}
	return format(date, options.dateFormat, {
		locale: locales[language],
		...(options.timezone ? { in: tz(options.timezone) } : {}),
	});
}
