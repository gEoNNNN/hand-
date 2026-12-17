# Din Casa Mare — modă tradițională moldovenească

Landing page e-commerce pentru brandul **Din Casa Mare**: cămăși cu altiță, rochii, ansambluri, podoabe și cadouri lucrate manual în Moldova.

Construit cu **Next.js 16 (App Router)**, **React 19**, **TypeScript** și CSS personalizat (fără framework de UI). Direcția vizuală pornește de la referințele alese — `ndukraine.com` și `annabo.fashion` — și le combină într-o identitate proprie: crem cald, vișiniu profund, auriu antic, tipografie editorială și motive de cusătură în cruciuliță.

![Din Casa Mare — previzualizare desktop](docs/preview-desktop.png)

<p align="center">
  <img src="docs/preview-mobile.png" alt="Din Casa Mare pe mobil" width="300" />
  &nbsp;&nbsp;
  <img src="docs/preview-mobile-shop.png" alt="Magazinul Din Casa Mare pe mobil" width="300" />
</p>

![Din Casa Mare — magazin în pregătire](docs/preview-shop.png)

## Pornire rapidă

```bash
npm install
npm run dev
```

Deschide [http://localhost:3000](http://localhost:3000).

Dacă PowerShell blochează `npm.ps1`, folosește `npm.cmd`:

```powershell
npm.cmd install
npm.cmd run dev
```

Build de producție:

```bash
npm run build
npm run start
```

Verificare de tipuri:

```bash
npm run typecheck
```

## Stadiul magazinului

La cererea clientului, **catalogul este intenționat gol pentru moment**:

- În secțiunea magazin nu sunt afișate produse inventate. În locul lor apar **8 carduri placeholder** cu imaginea goală a unui produs (umeraș pe fundal crem, cu motiv brodat) și cu câmpurile **„Preț —”** și **„Denumire —”**.
- Cardurile nu au butoane de cumpărare, quick view sau favorite — nu există încă produse reale de adăugat în coș.
- Cardurile de colecție afișează **„În curând”** în loc de număr de piese.
- Bara de sub titlul magazinului și căutarea explică faptul că colecția este în pregătire și invite la abonarea la newsletter.
- Bannerul editorial „Măriuca” a rămas ca teaser vizual, iar butonul duce la newsletter („Anunță-mă când apare”).
- Coșul, favoritele și căutarea funcționează în continuare, dar afișează stări goale / „În curând” până la apariția produselor.

### Cum adaugi produsele reale

Completează array-ul `PRODUCTS` din [`lib/products.ts`](lib/products.ts) cu obiecte de tip `Product` (nume, categorie, preț, imagine, descriere, mărimi etc.). Pagina detectează automat prezența produselor și trece pe catalogul complet:

- filtre pe colecții cu numărătoare;
- grid de produse cu badge-uri, prețuri vechi/noi, favorite și „Adaugă rapid”;
- quick view cu selecție de mărime / valoare și preț dinamic;
- coș cu cantități, prag de transport gratuit și checkout demo;
- căutare live cu sugestii și rezultate.

## Ce include

- **Hero editorial** cu fotografie full-bleed și sigiliu rotativ „Cusut manual · În Moldova” — fără cardul de produs din hero.
- **Bară de beneficii** — cusut manual, materiale naturale, transport gratuit peste 1.500 MDL, retur 14 zile.
- **Colecții** — patru carduri editoriale cu badge „În curând”, care derulează la magazin.
- **Magazin în pregătire** — bară „Colecția este în pregătire”, 8 carduri placeholder, banner pentru comenzi personalizate.
- **Banner editorial** pentru ediția „Măriuca”.
- **Povestea brandului** și secțiunea „Cum lucrăm” în trei pași.
- **Testimoniale** cu carusel manual (săgeți, indicatori, navigare cu tastatura).
- **Bandă animată**, galerie Instagram și **newsletter** cu validare, cod de reducere (`CASAMARE10`) și copiere în clipboard.
- **Footer complet** cu linkuri funcționale, metode de plată și wordmark decorativ „DIN CASA MARE”.

### Funcționalități păstrate pentru catalogul viitor

- Quick view cu selecție mărime/valoare, preț dinamic (inclusiv carduri cadou cu mai multe valori), adăugare în coș sau „Cumpără acum”.
- Coș lateral cu cantități, ștergere, subtotal, prag pentru transport gratuit și persistență în `localStorage` (`dincasamare.cart.v1`).
- Finalizare comandă în doi pași, cu validarea câmpurilor, calculul transportului (90 MDL sub pragul de 1.500 MDL) și ecran de confirmare cu număr de comandă.
- Favorite salvate local (`dincasamare.wishlist.v1`), cu drawer dedicat.
- Căutare live cu normalizare fără diacritice, sugestii, căutări populare, selecție cu Enter și stare „În curând” când catalogul este gol.
- Meniu mobil cu drawer, navigare către colecții, favorite, coș și căutare.
- Modale informative pentru livrare/retur, ghidul mărimilor, comenzi personalizate, confidențialitate, termeni și întrebări frecvente.
- Notificări toast cu acțiune directă către coș sau favorite.

### Accesibilitate și SEO

- Focus trap în toate overlay-urile, închidere cu `Escape` și readucerea focusului pe elementul care a deschis dialogul.
- Blocarea scroll-ului când un overlay este activ, `aria-pressed` / `aria-live` acolo unde contează, contrast AA și ținte de atingere de minimum 24 px.
- Ierarhie corectă a titlurilor, `lang="ro"`, `skip link`, texte alternative descriptive.
- Metadate Open Graph, `robots.txt`, `sitemap.xml` și date structurate JSON-LD (`Organization`, plus `ItemList` când există produse).

## Structură

```text
app/
  layout.tsx            fonturi, metadate, viewport
  page.tsx              punctul de intrare (server component)
  styles/               base.css, sections.css, overlays.css
  robots.ts, sitemap.ts, icon.svg
components/
  StoreProvider.tsx     coș, favorite, căutare, overlay-uri, toast
  LandingPage.tsx       compoziția secțiunilor
  Header.tsx, Hero.tsx, Shop.tsx, ProductCard.tsx, ...
  CartDrawer.tsx, QuickView.tsx, SearchOverlay.tsx, ...
hooks/
  useFocusTrap.ts
lib/
  products.ts           catalog (momentan gol), colecții, formatare prețuri
  content.ts            texte, testimoniale, proces, pagini info
public/
  images/               fotografii + imaginea placeholder pentru produse
  patterns/             pattern-uri SVG originale
```

## Personalizare

- **Produse și prețuri:** `lib/products.ts`
- **Texte, testimoniale, pagini info:** `lib/content.ts`
- **Culori și tokenuri:** `:root` din `app/styles/base.css`
- **Fonturi:** `app/layout.tsx` (Cormorant Garamond + Manrope prin `next/font/google`)

## Note importante

- **Checkout demo:** nu există backend, bază de date sau procesator de plăți. Comanda este simulată local, iar ecranul de confirmare spune explicit acest lucru.
- **Newsletter demo:** abonarea validează adresa și afișează codul `CASAMARE10`, dar nu trimite date către un serviciu extern.
- **Date placeholder:** domeniul `dincasamare.md`, adresa `salut@dincasamare.md`, contul `@dincasamare`, linkurile de social media și programul sunt exemple pentru demo. Înlocuiește-le înainte de lansare.
- **Texte demo:** testimonialele și descrierile din secțiunile editoriale sunt copy de prezentare și pot fi ajustate în `lib/content.ts`.
- **Fotografii:** imaginile din `public/images` sunt luate de pe [Pexels](https://www.pexels.com/license/) pentru demonstrație (ID-uri: 13958009, 13958011, 13958014, 13958017, 18404492, 16424677, 19867018, 6634563, 6634740, 12563260, 20297323, 41533860). Pentru lansare, înlocuiește-le cu fotografie proprie a produselor și meșterițelor.
- **Ilustrații SVG:** pattern-urile `public/patterns/*.svg` și imaginea placeholder `public/images/product-placeholder.svg` sunt create special pentru acest proiect.

## Verificări efectuate

- `npm run typecheck` — fără erori.
- `npm run build` — build de producție static, fără erori.
- Testare automată în Chrome (Playwright) la 320, 360, 390, 414, 768, 820, 1000, 1001, 1024, 1280, 1440 și 1920 px: fără overflow orizontal, fără suprapuneri în header, carduri placeholder corecte, căutare/coș/favorite în starea „În curând”, newsletter, modale, focus trap și readucerea focusului.
- Lighthouse pe build-ul de producție: **Accessibility 100**, **Best Practices 100**, **SEO 100**.
