# Taastrup Skytteforening – ny hjemmeside (skitse)

Astro + React + TypeScript. Statisk site med React-komponenter til de interaktive dele (kalender, driftsbesked, bestyrelsesværktøjer).

> Dette er en skitse. Login, medlemsliste og bestyrelsessiden er kun demo: ændringer gemmes i din egen browser (localStorage) og ingenting sendes. Medlemmer og aktiviteter er opdigtede. Foto og tekst tilhører foreningen.

## Kom i gang

Kræver Node.js 22.23 eller nyere.

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # bygger til ./dist
npm run preview    # viser det byggede site
```

Åbn mappen i VS Code og installer den anbefalede Astro-udvidelse, når du bliver spurgt.

## Docker

```bash
docker compose up --build    # http://localhost:8080
```

`Dockerfile` bygger sitet med Node og serverer `dist/` med nginx på port 8080. `nginx.conf` sætter sikkerhedsheadere (CSP, nosniff, ingen framing) og cache på billeder.

## Struktur

```
src/
  pages/            én fil pr. side (index, proev-skydning, kalender, log-ind,
                    medlemmer, bestyrelse, om-os, kontakt, 404)
  layouts/          Layout.astro: header, menu og footer
  components/       PageHero.astro + React-komponenter (*.tsx)
  data/             club.ts, site.ts (standardtekster, priser, tider: alt bestyrelsen kan rette),
                    events.ts, members.ts
  lib/store.ts      demo-lager i localStorage, deles mellem siderne
  components/       Live.tsx (viser redigerbart indhold), BoardTools.tsx + Editing.tsx (editoren)
  styles/global.css farver, typografi og layout
public/img/         foreningens fotos fra det nuværende site
```

Farver ligger som CSS-variabler øverst i `global.css` (`--blue`, `--navy`, `--sand` …) og har både lys og mørk variant.

## Næste skridt mod et rigtigt site

1. **Login og data:** erstat `src/lib/store.ts` med Supabase (EU-region). Tabeller: `members`, `activities`, `notices`, med Row Level Security pr. rolle (medlem, instruktør, bestyrelse). Login med `supabase.auth.signInWithOAuth` (Google, Microsoft/Azure, Apple) og mail-link (`signInWithOtp`).
2. **Beskyt sider:** `/medlemmer` og `/bestyrelse` skal kræve login. Det kræver enten en Astro-adapter (fx Cloudflare) til server-side tjek, eller at siderne kun henter data, når brugeren er logget ind.
3. **Indhold:** bestyrelsen kan allerede rette priser, tekster, adresser, tider, bestyrelse, aktiviteter og medlemmer på `/bestyrelse` (gemmes pt. kun i browseren). Når Supabase er på plads, gemmes `Site`-objektet fra `src/data/site.ts` i en tabel i stedet.
4. **Kontaktformular:** send via en serverfunktion med spamfilter (fx Cloudflare Turnstile).
5. **Hosting:** Cloudflare Pages (gratis til en forening), eller containeren her på egen server.
