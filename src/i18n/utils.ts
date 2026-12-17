import { defaultLanguage, type Language } from './ui';

type Translations<T> = Partial<Record<Language, Partial<T>>>;

export function useTranslations<T extends Record<string, unknown>>(
	lang: Language,
	dictionary: Translations<T>,
	namespace: string,
) {
	return function t<K extends keyof T>(key: K): T[K] {
		const localized: Partial<T> | undefined = dictionary[lang];
		const value = localized?.[key];
		if (value !== undefined) return value;

		const defaults: Partial<T> | undefined = dictionary[defaultLanguage];
		const fallback = defaults?.[key];
		if (fallback === undefined) {
			throw new Error(`Missing default translation: ${namespace}.${String(key)}`);
		}
		console.warn(`[i18n] Missing ${namespace}.${String(key)} for ${lang}; using ${defaultLanguage}.`);
		return fallback;
	};
}
