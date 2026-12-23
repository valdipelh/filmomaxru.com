// Объединённый каталог: фильмы (filmomax.ru) + сериалы (playcinema.ru).
// Данные: src/content/movies.json (parser/parse.py), src/content/shows.json (из бэкапа playcinema.ru).
import moviesRaw from '../content/movies.json';
import showsRaw from '../content/shows.json';

export type ItemType = 'movie' | 'show';

/** Сырая запись из movies.json (parser/parse.py) */
export interface Movie {
  slug: string;
  title: string;
  title_en: string | null;
  year: number | null;
  kp: number | null;
  imdb: number | null;
  desc: string | null;
  poster: string | null;
  backdrop: string | null;
  kp_id: number | null;
}

export interface Item {
  type: ItemType;
  slug: string;
  title: string;
  title_en: string | null;
  year: number | null;
  kp: number | null;
  imdb: number | null;
  desc: string | null;
  poster: string | null;
  backdrop: string | null;
  kp_id: number | null;
}

interface RawShow {
  slug: string;
  title: string;
  titleOriginal: string | null;
  description: string | null;
  poster: string | null;
  backdrop: string | null;
  kpRating: string | null;
  imdbRating: string | null;
  kinopoiskId: string | null;
}

const toNum = (v: string | null): number | null => {
  if (!v) return null;
  const n = Number(v.replace(',', '.'));
  return Number.isFinite(n) ? n : null;
};

export const MOVIES: Item[] = (moviesRaw as Movie[]).map((m) => ({
  type: 'movie',
  slug: m.slug,
  title: m.title,
  title_en: m.title_en,
  year: m.year,
  kp: m.kp,
  imdb: m.imdb,
  desc: m.desc,
  poster: m.poster,
  backdrop: m.backdrop,
  kp_id: m.kp_id,
}));

export const SHOWS: Item[] = ((showsRaw as { items: RawShow[] }).items).map((s) => ({
  type: 'show',
  slug: s.slug,
  title: s.title,
  title_en: s.titleOriginal,
  year: null,
  kp: toNum(s.kpRating),
  imdb: toNum(s.imdbRating),
  desc: s.description,
  poster: s.poster,
  backdrop: s.backdrop,
  kp_id: s.kinopoiskId ? Number(s.kinopoiskId) : null,
}));

// Чередуем фильм/сериал, чтобы оба типа были на каждой странице каталога
function interleave(a: Item[], b: Item[]): Item[] {
  const out: Item[] = [];
  const [long, short] = a.length >= b.length ? [a, b] : [b, a];
  for (let i = 0; i < short.length; i++) {
    out.push(long[i], short[i]);
  }
  out.push(...long.slice(short.length));
  return out;
}

export const CATALOG = interleave(MOVIES, SHOWS);

export const PER_PAGE = 24;
export const TOTAL_PAGES = Math.ceil(CATALOG.length / PER_PAGE);
export const TOTAL_ITEMS = CATALOG.length;
export const TOTAL_MOVIES = MOVIES.length;
export const TOTAL_SHOWS = SHOWS.length;

export function pageSlice(page: number): Item[] {
  return CATALOG.slice((page - 1) * PER_PAGE, page * PER_PAGE);
}

/** Диапазон позиций на странице для SEO-текста: «217-240 из 17323» */
export function pageRange(page: number): { start: number; end: number } {
  return {
    start: (page - 1) * PER_PAGE + 1,
    end: Math.min(page * PER_PAGE, TOTAL_ITEMS),
  };
}

export function itemUrl(item: Item): string {
  return `/${item.type}/${item.slug}/`;
}

export function catalogTitle(page: number): string {
  const base = 'ФильмоМакс - Смотреть фильмы и сериалы онлайн бесплатно';
  return page === 1 ? base : `${base}. Страница ${page}`;
}

export function catalogDescription(page: number): string {
  const base = `Лучший каталог фильмов и сериалов для бесплатного просмотра онлайн. ${TOTAL_MOVIES} фильмов и ${TOTAL_SHOWS} сериалов в HD качестве без регистрации. Рейтинги КиноПоиск и IMDb.`;
  return `${base} Страница ${page} из ${TOTAL_PAGES}.`;
}
