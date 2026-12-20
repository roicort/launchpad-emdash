import { i18n } from 'astro:config/server';

const availableLanguages = [
	{ code: 'en', label: 'English' },
	{ code: 'es', label: 'Español' },
	{ code: 'pt', label: 'Português' },
	{ code: 'fr', label: 'Français' },
	{ code: 'ru', label: 'Русский' },
	{ code: 'zh', label: '中文' },
] as const;

export type Language = (typeof availableLanguages)[number]['code'];

export function resolveLanguages(locales: readonly (string | { path: string })[]) {
	return locales.map((locale) => {
		if (typeof locale !== 'string') throw new Error('Custom i18n locale paths are not supported.');
		const code = locale;
		const language = availableLanguages.find((entry) => entry.code === code);
		if (!language) throw new Error(`Missing i18n language configuration for locale: ${code}`);
		return language;
	});
}

if (!i18n) throw new Error('Astro i18n is not configured.');
const configuredI18n = i18n;
export const languages = resolveLanguages(configuredI18n.locales);

export function getLanguage(locale: string | undefined): Language {
	const selectedLocale = locale ?? configuredI18n.defaultLocale;
	if (!selectedLocale) throw new Error('Astro i18n.defaultLocale is not configured.');
	const language = languages.find(({ code }) => code === selectedLocale);
	if (language) return language.code;
	throw new Error(`Missing translations for locale: ${selectedLocale}`);
}

export const defaultLanguage = getLanguage(undefined);

export const ui = {
	en: {
		home: 'Home', blog: 'Blog', about: 'About', projects: 'Projects',
		navigation: 'Navigation', toggleNavigation: 'Toggle navigation', search: 'Search',
		openSearch: 'Open search dialog', closeSearch: 'Close search dialog', searchInputLabel: 'Search published content',
		searchTitle: 'Find anything on the site',
		searchFootnote: 'Search published posts, pages, and projects.',
		searchLoading: 'Searching...', searchNoResults: 'No results found.',
		github: 'Visit the GitHub repository', debug: 'Toggle debug borders', theme: 'Toggle theme',
		resources: 'Resources', collections: 'Content collections', connect: 'Connect',
		rights: 'All rights reserved.', designedBy: 'Designed by', in: 'in',
		previous: 'Previous', next: 'Next', testimonial: 'Go to testimonial',
		thoughts: 'Some thoughts', blogDescription: 'Stories and more about development',
		viewPosts: 'View all posts', language: 'Language',
		inEnglish: 'In English', noPosts: 'No posts published yet.',
		fallbackContent: 'This content is not available in your language. Showing:',
		author: 'Author', aboutAuthors: 'About the authors', guestAuthor: 'Guest author',
		authorFocus: 'Focus', authorSocial: 'Social links', recentPosts: 'Recent posts',
		website: 'Website', yes: 'Yes', no: 'No', noTeamBylines: 'No team members have published posts in this language yet.',
		filterContent: 'Filter content', allTerms: 'All', applyFilters: 'Apply filters', clearFilters: 'Clear filters', noFilterResults: 'No results match the selected filters.',
	},
	es: {
		home: 'Inicio', blog: 'Blog', about: 'Nosotros', projects: 'Proyectos',
		navigation: 'Navegación', toggleNavigation: 'Abrir o cerrar navegación', search: 'Buscar',
		openSearch: 'Abrir búsqueda', closeSearch: 'Cerrar búsqueda', searchInputLabel: 'Buscar contenido publicado',
		searchTitle: 'Busca en todo el sitio',
		searchFootnote: 'Busca artículos, páginas y proyectos publicados.',
		searchLoading: 'Buscando...', searchNoResults: 'No se encontraron resultados.',
		github: 'Visitar el repositorio en GitHub', debug: 'Mostrar u ocultar bordes de depuración', theme: 'Cambiar tema',
		resources: 'Recursos', collections: 'Colecciones de contenido', connect: 'Contacto',
		rights: 'Todos los derechos reservados.', designedBy: 'Diseñado por', in: 'en',
		previous: 'Anterior', next: 'Siguiente', testimonial: 'Ir al testimonio',
		thoughts: 'Algunas ideas', blogDescription: 'Historias y más sobre desarrollo',
		viewPosts: 'Ver todos los artículos', language: 'Idioma',
		inEnglish: 'En inglés', noPosts: 'Aún no hay artículos publicados.',
		fallbackContent: 'Este contenido no está disponible en tu idioma. Mostrando:',
		author: 'Autor', aboutAuthors: 'Sobre los autores', guestAuthor: 'Autor invitado',
		authorFocus: 'Enfoque', authorSocial: 'Redes sociales', recentPosts: 'Artículos recientes',
		website: 'Sitio web', yes: 'Sí', no: 'No', noTeamBylines: 'Aún no hay autores con artículos publicados en este idioma.',
		filterContent: 'Filtrar contenido', allTerms: 'Todos', applyFilters: 'Aplicar filtros', clearFilters: 'Limpiar filtros', noFilterResults: 'No hay resultados para los filtros seleccionados.',
	},
	pt: {
		home: 'Início', blog: 'Blog', about: 'Sobre', projects: 'Projetos',
		navigation: 'Navegação', toggleNavigation: 'Abrir ou fechar navegação', search: 'Buscar',
		openSearch: 'Abrir busca', closeSearch: 'Fechar busca', searchInputLabel: 'Buscar conteúdo publicado',
		searchTitle: 'Busque em todo o site',
		searchFootnote: 'Busque artigos, páginas e projetos publicados.',
		searchLoading: 'Buscando...', searchNoResults: 'Nenhum resultado encontrado.',
		github: 'Visitar o repositório no GitHub', debug: 'Mostrar ou ocultar bordas de depuração', theme: 'Alterar tema',
		resources: 'Recursos', collections: 'Coleções de conteúdo', connect: 'Contato',
		rights: 'Todos os direitos reservados.', designedBy: 'Criado por', in: 'em',
		previous: 'Anterior', next: 'Próximo', testimonial: 'Ir para o depoimento',
		thoughts: 'Algumas ideias', blogDescription: 'Histórias e mais sobre desenvolvimento',
		viewPosts: 'Ver todos os artigos', language: 'Idioma',
		inEnglish: 'Em inglês', noPosts: 'Ainda não há artigos publicados.',
		fallbackContent: 'Este conteúdo não está disponível no seu idioma. Exibindo:',
		author: 'Autor', aboutAuthors: 'Sobre os autores', guestAuthor: 'Autor convidado',
		authorFocus: 'Foco', authorSocial: 'Redes sociais', recentPosts: 'Artigos recentes',
		website: 'Site', yes: 'Sim', no: 'Não', noTeamBylines: 'Ainda não há autores com artigos publicados neste idioma.',
		filterContent: 'Filtrar conteúdo', allTerms: 'Todos', applyFilters: 'Aplicar filtros', clearFilters: 'Limpar filtros', noFilterResults: 'Nenhum resultado corresponde aos filtros selecionados.',
	},
	fr: {
		home: 'Accueil', blog: 'Blog', about: 'À propos', projects: 'Projets',
		navigation: 'Navigation', toggleNavigation: 'Ouvrir ou fermer la navigation', search: 'Rechercher',
		openSearch: 'Ouvrir la recherche', closeSearch: 'Fermer la recherche', searchInputLabel: 'Rechercher du contenu publié',
		searchTitle: 'Rechercher sur tout le site',
		searchFootnote: 'Recherchez des articles, pages et projets publiés.',
		searchLoading: 'Recherche en cours...', searchNoResults: 'Aucun résultat.',
		github: 'Visiter le dépôt GitHub', debug: 'Afficher ou masquer les bordures de débogage', theme: 'Changer de thème',
		resources: 'Ressources', collections: 'Collections de contenu', connect: 'Contact',
		rights: 'Tous droits réservés.', designedBy: 'Conçu par', in: 'à',
		previous: 'Précédent', next: 'Suivant', testimonial: 'Aller au témoignage',
		thoughts: 'Quelques réflexions', blogDescription: 'Des histoires et des nouvelles du développement',
		viewPosts: 'Voir tous les articles', language: 'Langue',
		inEnglish: 'En anglais', noPosts: 'Aucun article publié pour le moment.',
		fallbackContent: 'Ce contenu n’est pas disponible dans votre langue. Affichage :',
		author: 'Auteur', aboutAuthors: 'À propos des auteurs', guestAuthor: 'Auteur invité',
		authorFocus: 'Spécialité', authorSocial: 'Réseaux sociaux', recentPosts: 'Articles récents',
		website: 'Site web', yes: 'Oui', no: 'Non', noTeamBylines: 'Aucun auteur n’a encore publié d’articles dans cette langue.',
		filterContent: 'Filtrer le contenu', allTerms: 'Tous', applyFilters: 'Appliquer les filtres', clearFilters: 'Effacer les filtres', noFilterResults: 'Aucun résultat pour les filtres sélectionnés.',
	},
	ru: {
		home: 'Главная', blog: 'Блог', about: 'О нас', projects: 'Проекты',
		navigation: 'Навигация', toggleNavigation: 'Открыть или закрыть меню', search: 'Поиск',
		openSearch: 'Открыть поиск', closeSearch: 'Закрыть поиск', searchInputLabel: 'Поиск опубликованного контента',
		searchTitle: 'Поиск по всему сайту',
		searchFootnote: 'Ищите опубликованные статьи, страницы и проекты.',
		searchLoading: 'Поиск...', searchNoResults: 'Ничего не найдено.',
		github: 'Открыть репозиторий на GitHub', debug: 'Показать или скрыть границы отладки', theme: 'Сменить тему',
		resources: 'Ресурсы', collections: 'Коллекции контента', connect: 'Связаться',
		rights: 'Все права защищены.', designedBy: 'Дизайн:', in: 'из',
		previous: 'Назад', next: 'Вперёд', testimonial: 'Перейти к отзыву',
		thoughts: 'Наши мысли', blogDescription: 'Истории и материалы о разработке',
		viewPosts: 'Все статьи', language: 'Язык',
		inEnglish: 'На английском', noPosts: 'Пока нет опубликованных статей.',
		fallbackContent: 'Этот материал недоступен на вашем языке. Показан язык:',
		author: 'Автор', aboutAuthors: 'Об авторах', guestAuthor: 'Приглашённый автор',
		authorFocus: 'Специализация', authorSocial: 'Социальные сети', recentPosts: 'Последние статьи',
		website: 'Веб-сайт', yes: 'Да', no: 'Нет', noTeamBylines: 'Пока нет авторов с опубликованными статьями на этом языке.',
		filterContent: 'Фильтровать материалы', allTerms: 'Все', applyFilters: 'Применить фильтры', clearFilters: 'Очистить фильтры', noFilterResults: 'По выбранным фильтрам ничего не найдено.',
	},
	zh: {
		home: '首页', blog: '博客', about: '关于我们', projects: '项目',
		navigation: '导航', toggleNavigation: '打开或关闭导航', search: '搜索',
		openSearch: '打开搜索', closeSearch: '关闭搜索', searchInputLabel: '搜索已发布内容',
		searchTitle: '搜索整个网站',
		searchFootnote: '搜索已发布的文章、页面和项目。',
		searchLoading: '正在搜索...', searchNoResults: '没有找到结果。',
		github: '访问 GitHub 仓库', debug: '显示或隐藏调试边框', theme: '切换主题',
		resources: '资源', collections: '内容集合', connect: '联系我们',
		rights: '版权所有。', designedBy: '设计：', in: '于',
		previous: '上一条', next: '下一条', testimonial: '前往客户评价',
		thoughts: '一些想法', blogDescription: '关于开发的故事与见解',
		viewPosts: '查看所有文章', language: '语言',
		inEnglish: '英文内容', noPosts: '暂未发布文章。',
		fallbackContent: '此内容尚无您的语言版本。当前显示：',
		author: '作者', aboutAuthors: '关于作者', guestAuthor: '特邀作者',
		authorFocus: '专长', authorSocial: '社交媒体', recentPosts: '最新文章',
		website: '网站', yes: '是', no: '否', noTeamBylines: '目前没有作者以此语言发布文章。',
		filterContent: '筛选内容', allTerms: '全部', applyFilters: '应用筛选', clearFilters: '清除筛选', noFilterResults: '没有符合所选筛选条件的结果。',
	},
} satisfies { en: Record<string, string> } & Partial<Record<Language, Record<string, string>>>;

for (const { code } of languages) {
	if (!Object.hasOwn(ui, code)) throw new Error(`Missing UI dictionary for locale: ${code}`);
}

