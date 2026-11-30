# Toolz: Etap 1–2 (fundament + pierwsze narzędzia)

Astro + Preact. Statyczne strony (SEO), narzędzia ładowane leniwie i działające w przeglądarce.

## Start

```bash
npm install
npm run dev      # http://localhost:4321  (przekierowuje na /en/)
npm test         # Vitest: logika, walidacja, wyszukiwarka, kontrakt rejestru
npm run check    # astro check (TypeScript)
npm run build    # statyczny build do dist/
```

## Struktura

```
src/core/        typy (ToolDefinition), rejestr, wyszukiwarka, walidacja, analityka
src/tools/<id>/  jeden folder = jedno narzędzie (tool.ts, content.ts, run.ts lub ui.tsx)
src/components/  Dropzone, ToolRunner, SearchBox, ToolRow
src/pages/       [lang]/, [lang]/[category]/, [lang]/[category]/[tool]/
src/i18n/ui.ts   teksty interfejsu EN/PL
```

## Narzędzia (14)

| ID | Kategoria | Silnik |
|---|---|---|
| image-converter | image | canvas |
| image-resizer | image | canvas |
| image-compressor | image | canvas |
| json-formatter | developer | UI |
| base64 | developer | UI |
| password-generator | developer | UI |
| url-encoder | developer | UI |
| csv-to-json | document | parser |
| word-counter | text | UI |
| case-converter | text | UI |
| text-line-tools | text | UI |
| slug-generator | text | UI |
| margin-calculator | business | UI |
| unit-converter | business | UI |

## Dodanie narzędzia

1. Skopiuj `src/tools/image-converter` (plikowe) albo `margin-calculator` / `json-formatter` (własny UI).
2. Zmień `id` (= nazwa folderu), `slug`, `meta`, `keywords`, `content.ts` (EN + PL).
3. Opcjonalnie dopisz ID do `src/core/featured.ts` (sekcja „Popularne”).
4. Gotowe. Rejestr, strona, kategoria, wyszukiwarka i sitemap wykryją je same. `npm test` sprawdzi kontrakt.

## Przed pierwszym wdrożeniem

- Ustaw prawdziwą domenę w `astro.config.mjs` (`site`).
- Cloudflare Pages: build `npm run build`, katalog `dist`.
- `PUBLIC_ANALYTICS_URL` (opcjonalnie): adres anonimowych zdarzeń.
- Google Search Console: dodaj domenę i wyślij `sitemap-index.xml`.

## Świadomie odłożone

- Baner zgody (CMP) i reklamy: Etap 4.
- ZIP dla wielu plików (`fflate`): z pierwszym narzędziem wsadowym wymagającym paczki.
- Pagefind: przy kilkudziesięciu narzędziach.
- Popularność z analityki: teraz lista w `featured.ts`.
