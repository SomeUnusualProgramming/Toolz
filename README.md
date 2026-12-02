# Toolz

Astro + Preact. Statyczne strony (SEO), narzędzia ładowane leniwie i działające lokalnie w przeglądarce.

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
src/core/         typy (ToolDefinition), rejestr, wyszukiwarka, filtry, ulubione, walidacja, analityka
src/tools/<id>/   jeden folder = jedno narzędzie (tool.ts, content.ts, run.ts lub ui.tsx)
src/components/   Dropzone, ToolCatalog, ToolRunner, ToolPreview, FavoriteToggle, HelpPanel, WorkflowStages
src/pages/        [lang]/, [lang]/[category]/, [lang]/[category]/[tool]/, 404
src/i18n/         teksty interfejsu EN/PL (index.ts, locales/en.ts, locales/pl.ts)
```

## Narzędzia (17)

| ID | Kategoria | Silnik |
|---|---|---|
| pdf-merger | pdf | pdf-lib |
| pdf-splitter | pdf | UI (pdf-lib) |
| image-converter | image | canvas |
| image-resizer | image | canvas |
| image-compressor | image | canvas |
| image-cropper | image | UI (canvas) |
| csv-to-json | document | UI (parser) |
| json-formatter | developer | UI |
| base64 | developer | UI |
| password-generator | developer | UI |
| url-encoder | developer | UI |
| word-counter | text | UI |
| case-converter | text | UI |
| text-line-tools | text | UI |
| slug-generator | text | UI |
| margin-calculator | business | UI |
| unit-converter | business | UI |

## Dodanie narzędzia

1. Skopiuj `src/tools/image-converter` (plikowe) albo `margin-calculator` / `json-formatter` (własny UI).
2. Zmień `id` (= nazwa folderu), `slug`, `meta`, `keywords`, `content.ts` (EN + PL).
3. Dodaj podgląd w `src/components/ToolPreview.tsx` (opcjonalnie; inaczej użyty zostanie skrót nazwy).
4. Gotowe. Rejestr, strona, kategoria, wyszukiwarka i sitemap wykryją je same. `npm test` sprawdzi kontrakt.

## Przed pierwszym wdrożeniem

- Ustaw prawdziwą domenę w `astro.config.mjs` (`site`).
- Cloudflare Pages: build `npm run build`, katalog `dist`.
- `PUBLIC_ANALYTICS_URL` (opcjonalnie): adres anonimowych zdarzeń.
- Google Search Console: dodaj domenę i wyślij `sitemap-index.xml`.
- Skopiuj `.env.example` do `.env.local`, wpisz zweryfikowany identyfikator `ca-pub-...` i utworzone sloty AdSense.
- `PUBLIC_ADS_ENABLED=true` uruchamia reklamy dopiero po zaakceptowaniu przez użytkownika.
- Uzupełnij dane administratora i firmę/operatora w `/pl/privacy/` i `/en/privacy/` przed publikacją.
