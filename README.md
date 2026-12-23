<div align="center">

<img src="public/logo.svg" alt="ФильмоМакс" width="180"/>

# 🎬 ФильмоМакс

**filmomaxru.com** — объединённый онлайн-каталог фильмов и сериалов на чистой статике

**10 960 фильмов** · **6 363 сериала** · **18 045 страниц** · **Lighthouse 100/100** ⚡

[![Astro](https://img.shields.io/badge/Astro_6-_BC52EE?style=for-the-badge&logo=astro&logoColor=white)](https://astro.build)
[![Tailwind](https://img.shields.io/badge/Tailwind_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Static](https://img.shields.io/badge/Вывод-статика-success?style=for-the-badge&logo=nginx&logoColor=white)](https://filmomaxru.com)

[![Performance](https://img.shields.io/badge/⚡_Performance-100-brightgreen?style=flat-square)](#-производительность)
[![SEO](https://img.shields.io/badge/🔍_SEO-100-brightgreen?style=flat-square)](#-производительность)
[![CLS](https://img.shields.io/badge/CLS-0.013-brightgreen?style=flat-square)](#-производительность)
[![LCP](https://img.shields.io/badge/LCP-1.5s-brightgreen?style=flat-square)](#-производительность)
[![Pages](https://img.shields.io/badge/страниц-18_045-blue?style=flat-square)](#-структура-сайта)

</div>

---

## 📖 О проекте

Миграция двух старых каталогов в единый статический сайт:

| Источник | Контент | Объём |
|---|---|---|
| 🎞️ `filmomax.ru` | Фильмы | **10 960** |
| 📺 `playcinema.ru` | Сериалы | **6 363** |

Дизайн унаследован от filmomax.ru, вся старая URL-структура **сохранена 1-в-1** — это критично для SEO и накопленных позиций в поиске.

## 🚀 Быстрый старт

```bash
# 1. Установить зависимости
npm install

# 2. Запустить dev-сервер
npm run dev          # → http://localhost:4321

# 3. Собрать production
npm run build        # → dist/ — 18 045 страниц за ~12 сек

# 4. Предпросмотр сборки
npm run preview
```

## 🏗️ Архитектура

```mermaid
flowchart LR
    subgraph sources["📥 Источники данных"]
        A["🎞️ Бэкап filmomax.ru<br/>public_html/*.html"]
        B["📺 Бэкап playcinema.ru<br/>data.json"]
    end

    subgraph pipeline["⚙️ Конвейер"]
        P["🐍 parser/parse.py<br/>npm run parse"]
        M["🗂️ src/content/<br/>movies.json + shows.json"]
    end

    subgraph astro["🚀 Astro 6"]
        C["🧩 Компоненты .astro<br/>Layouts · Pages · Cards"]
        BLD["📦 astro build<br/>~12 сек"]
    end

    subgraph out["📤 Результат"]
        D["📁 dist/<br/>18 045 HTML"]
        S["🗺️ sitemap-index.xml<br/>18 043 URL"]
    end

    subgraph server["🖥️ Продакшен"]
        N["nginx + HestiaCP<br/>чистая статика"]
    end

    A --> P
    B --> M
    P --> M
    M --> C
    C --> BLD
    BLD --> D
    BLD --> S
    D -->|"🚢 rsync (deploy.sh)"| N
```

<details>
<summary><b>🧬 Схема данных страницы фильма</b></summary>

```mermaid
erDiagram
    MOVIES_JSON ||--o{ MOVIE_PAGE : "getStaticPaths"
    MOVIE_PAGE {
        string slug "movie/slug-год/"
        string title "Название на русском"
        string titleOriginal "Оригинал"
        text description "Описание сюжета"
        string poster "Постер 396×594"
        string backdrop "Фон 960×540"
        float kpRating "Рейтинг КП"
        float imdbRating "Рейтинг IMDb"
        string kinopoiskId "Зеркало KP /film/id/"
        string imdbId "JSON-LD Movie"
    }
    SHOWS_JSON ||--o{ SHOW_PAGE : "getStaticPaths"
    SHOW_PAGE {
        string slug "show/slug/"
        string title "Название сериала"
        string kinopoiskId "Зеркало KP /series/id/"
        string imdbId "JSON-LD TVSeries"
    }
```

</details>

## 🗺️ Структура сайта

```mermaid
flowchart TD
    ROOT["🏠 filmomaxru.com/"] --> CAT["📇 Каталог — страница 1<br/>24 карточки, фильмы ⟷ сериалы"]
    CAT --> PG["📄 Пагинация /2/ … /722/<br/>722 страницы"]
    ROOT --> MOV["🎞️ /movie/&lt;slug&gt;-&lt;год&gt;/<br/>10 960 страниц"]
    ROOT --> SHW["📺 /show/&lt;slug&gt;/<br/>6 363 страницы"]
    MOV & SHW --> PLAYER["▶️ Плеер serialmood.cc<br/>+ зеркала Кинопоиска"]
    ROOT --> META["🤖 robots.txt · sitemap-index.xml<br/>JSON-LD: Movie / TVSeries"]
```

**Примеры URL** (структура старых сайтов сохранена):

| Тип | Шаблон | Пример |
|---|---|---|
| Каталог | `/` · `/2/` … `/722/` | `/457/` |
| Фильм | `/movie/<slug>-<год>/` | `/movie/the_mask-1994/` |
| Сериал | `/show/<slug>/` | `/show/breaking_bad/` |

> ⚠️ **Нюанс:** страницы `/404/` не существует — конфликт с `404.html`, так было и на старом filmomax.ru.

## 📊 Контент в цифрах

```mermaid
pie title Распределение страниц (18 045)
    "Фильмы — 10 960" : 10960
    "Сериалы — 6 363" : 6363
    "Каталог — 722" : 722
```

| Файл данных | Откуда | Как обновить |
|---|---|---|
| `src/content/movies.json` | бэкап filmomax.ru | `npm run parse` → `parser/parse.py` |
| `src/content/shows.json` | бэкап playcinema.ru | скопировать свежий `data.json` |

## 📂 Структура проекта

```
filmomaxru.com/
├── 📁 public/                  # статика: favicon, logo, og-image, robots.txt
├── 📁 parser/                  # 🐍 парсер бэкапа → movies.json (не публикуется)
├── 📁 src/
│   ├── 🧩 components/
│   │   ├── CatalogHero.astro   # шапка каталога
│   │   ├── Features.astro      # преимущества на главной
│   │   ├── Header.astro        # навигация
│   │   ├── Footer.astro
│   │   ├── MovieCard.astro     # карточка в каталоге
│   │   ├── MoviePage.astro     # страница тайтла + плеер
│   │   └── Pagination.astro
│   ├── 📄 layouts/
│   │   ├── BaseLayout.astro    # <head>, метрика, JSON-LD
│   │   └── CatalogLayout.astro # обёртка каталога
│   ├── 🗂️ content/
│   │   ├── movies.json         # 🎞️ 10 960 фильмов (генерируется)
│   │   └── shows.json          # 📺 6 363 сериала
│   ├── 📄 pages/
│   │   ├── index.astro         # /
│   │   ├── [page].astro        # /2/ … /722/
│   │   ├── 404.astro
│   │   ├── movie/              # /movie/<slug>/
│   │   └── show/               # /show/<slug>/
│   ├── 🧠 lib/catalog.ts       # логика каталога
│   ├── 🔧 utils/format.ts      # форматирование рейтингов/дат
│   └── 🎨 styles/global.css
├── astro.config.mjs            # static + inlineStylesheets + prefetch
├── deploy.sh                   # 🚢 деплой (локально, не в git)
└── package.json
```

## ⚡ Производительность

Задача — идеальный Lighthouse на мобильных. Достигнуто:

| Метрика | Значение | Как |
|---|---|---|
| ⚡ Performance | **100** | 0 render-blocking запросов |
| 🔍 SEO | **100** | sitemap, robots, JSON-LD |
| 📐 CLS | **0.013** | фиксированные размеры постеров |
| ⏱️ TBT | **40 мс** | почти 0 JS |
| 🖼️ LCP | **1.5 с** | инлайн-CSS в `<head>` |

**Приёмы, зашитые в конфиг:**

- 🎨 `inlineStylesheets: 'always'` — весь CSS инлайнится в HTML → **0 внешних CSS**
- ✂️ `compressHTML: true` + минификация через **lightningcss**
- 🔤 **0 внешних шрифтов** — Inter самохостинг через `@fontsource-variable/inter`
- ⏭️ `prefetch: prefetchAll` (strategy `viewport`) — мгновенные переходы по каталогу
- 🔗 `trailingSlash: 'always'` — URL дружелюбны к nginx-статике

## 🚢 Деплой

```mermaid
flowchart LR
    A["💻 npm run build"] --> B["📁 dist/<br/>18 045 файлов"]
    B --> C["🚢 deploy.sh<br/>rsync --delete"]
    C --> D["🖥️ Сервер<br/>HestiaCP + nginx"]
    D --> E["🌐 filmomaxru.com<br/>HTTPS · Let's Encrypt"]
```

```bash
bash deploy.sh              # сборка + заливка
bash deploy.sh --no-build   # только заливка последнего dist/
```

> 🔐 **Приватность:** `deploy.sh` содержит адрес сервера и не коммитится в git (см. `.gitignore`).

## 🧪 Полезные проверки после сборки

```bash
# живой sitemap
curl -s http://localhost:4321/sitemap-index.xml | head

# страница фильма отвечает 200
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:4321/movie/the_mask-1994/

# несуществующий тайтл отвечает 404
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:4321/movie/nonexistent/
```

---

<div align="center">

**ФильмоМакс** · статистика — [Яндекс.Метрика](https://metrika.yandex.ru) · Astro 6 + Tailwind 4

⭐ Собрано с ♥ на чистой статике — ни одного лишнего килобайта

</div>
