# First We Meet

Website van First We Meet: events om echt mensen te ontmoeten in Rotterdam.
Built with [Astro](https://astro.build) as a fully static site.

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Pagina's

- `/` — home: wat komt eraan (4 events), wat we doen, de eerste avond, oproepen
- `/blind-dates` — hoe een blind date night werkt + aanmelden (Tally NL/EN)
- `/oproepen` — prikbord met oproepen, reageren en zelf een oproep plaatsen

## Waar pas je wat aan?

| Wat | Bestand |
| --- | --- |
| Domein, socials, e-mail, Tally-links, prijs, locatie | `src/data/site.ts` |
| Aankomende events (namen onthullen: `revealed: true`, `date`) | `src/data/events.ts` |
| Oproepen op het prikbord | `src/data/oproepen.ts` |
| Paginaonderdelen | `src/components/*.astro` |
| Kleuren en lettertypes | `src/styles/global.css` |
| Foto's (alleen geblurde gezichten!) | `public/fotos/` |

## Oproepen: zo werkt het

1. Iemand plaatst een oproep via Tally (`X5eNbP`, staat ingebed op `/oproepen`) of stuurt een DM.
2. Jullie lezen hem na en zetten hem in `src/data/oproepen.ts` (nieuw `id`, `categorie`, `titel`, `tekst`, en alleen `naam`/`leeftijd` als die persoon dat wil).
3. Reacties komen binnen via Tally (`laN4Eo`); het formulier krijgt automatisch het oproep-id en de titel mee.
4. Haal de drie voorbeeldoproepen (`voorbeeld: true`) weg zodra er echte staan.

Zet nooit e-mailadressen of andere contactgegevens in `oproepen.ts`.

## Hosting (free)

**Netlify:** "Add new site" → import this repo. Build command `npm run build`, publish directory `dist`.
**Vercel:** "Add new project" → import this repo. Astro is detected automatically.
