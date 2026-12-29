# AnimalSync — strona www

Statyczna strona (HTML + CSS + odrobina JS, bez bibliotek), składana przez Jekyll na GitHub Pages.

- `index.html` — wersja polska, `en/index.html` — wersja angielska
- `regulamin.html`, `polityka-prywatnosci.html` + tłumaczenia `en/terms.html`, `en/privacy.html`
- `dziekuje.html`, `en/thank-you.html` (po wysłaniu formularza)
- `assets/style.css`, `assets/main.js`, `assets/img/` (WebP; `og.jpg` zostaje JPEG dla Facebooka), `assets/fonts/` (EB Garamond (zapasowo dla Palatino))
- `robots.txt`, `sitemap.xml`, favicony w katalogu głównym

Podgląd: GitHub Pages (gałąź `main`, katalog główny).

Formularz wysyła zgłoszenia przez FormSubmit na `info.animalsync@gmail.com`. Pierwsze wysłanie przychodzi jako
mail aktywacyjny od FormSubmit; trzeba w nim kliknąć „Activate”. Dopiero potem zgłoszenia trafiają do skrzynki.

## Domena

`animalsync.pl` jest zarejestrowana na aftermarket.pl i wskazuje na GitHub Pages (4 rekordy A, `www` jako CNAME na
`ruminsky.github.io`). Plik `CNAME` w katalogu głównym musi zostać, bez niego domena przestanie działać.
