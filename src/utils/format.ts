// Форматирование рейтингов как на старом сайте: 7.988 → "7,988", 8.7 → "8,7", 7 → "7"
export function formatRating(value: number | null | undefined, maxDecimals = 3): string {
  if (value === null || value === undefined) return '';
  let s = value.toFixed(maxDecimals);
  if (s.includes('.')) {
    s = s.replace(/0+$/, '').replace(/\.$/, '');
  }
  return s.replace('.', ',');
}

// Платформы «Смотреть» — плеер serialmood.cc для фильмов и сериалов.
// Фильмы: serialmood.cc/movie/<slug>/ + зеркала KP через /film/<id>/
// Сериалы: serialmood.cc/show/<slug>/ + зеркала KP через /series/<id>/
export interface Platform {
  name: string;
  emoji: string;
  color: string; // tailwind-классы кнопки
  url: string;
}

export function watchPlatforms(type: 'movie' | 'show', slug: string, kpId: number | null): Platform[] {
  const kpPath = type === 'movie' ? 'film' : 'series';
  const playerUrl =
    type === 'movie' ? `https://serialmood.cc/movie/${slug}/` : `https://serialmood.cc/show/${slug}/`;

  const platforms: Platform[] = [
    {
      name: 'SerialMood',
      emoji: '🎬',
      color: 'bg-primary-600 hover:bg-primary-500 border-primary-500',
      url: playerUrl,
    },
  ];
  if (kpId) {
    const mirrors: [string, string, string, string][] = [
      ['Kinopoisk', '🍊', 'bg-orange-600 hover:bg-orange-500 border-orange-500', 'kinopoisk.ru'],
      ['Kinopoisk Gold', '🟡', 'bg-yellow-600 hover:bg-yellow-500 border-yellow-500', 'kinopoisk.gold'],
      ['Kinopoisk Film', '🔴', 'bg-red-600 hover:bg-red-500 border-red-500', 'kinopoisk.film'],
      ['Kinopoisk GG', '🟢', 'bg-green-600 hover:bg-green-500 border-green-500', 'kinopoisk.gg'],
      ['Kinopoisk CX', '🔵', 'bg-blue-600 hover:bg-blue-500 border-blue-500', 'kinopoisk.cx'],
      ['Kinopoisk K', '🟣', 'bg-purple-600 hover:bg-purple-500 border-purple-500', 'kinopoiskkK.ru'],
      ['Kinopoisk VIP', '🟤', 'bg-pink-600 hover:bg-pink-500 border-pink-500', 'kinopoisk.vip'],
      ['Kinopoisk CFD', '⚫', 'bg-indigo-600 hover:bg-indigo-500 border-indigo-500', 'kinopoisk.cfd'],
    ];
    for (const [name, emoji, color, domain] of mirrors) {
      platforms.push({ name, emoji, color, url: `https://${domain}/${kpPath}/${kpId}/` });
    }
  }
  return platforms;
}

