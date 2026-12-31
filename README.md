# AnimalSync — strona www

Statyczna strona (HTML + CSS + odrobina JS, bez bibliotek), składana przez Jekyll na GitHub Pages.

- `index.html` — wersja polska, `en/index.html` — wersja angielska
- `kurs.html` — podstrona kursu (tylko PL), treść w `_data/kurs.yml`
- `regulamin.html`, `polityka-prywatnosci.html` + tłumaczenia `en/terms.html`, `en/privacy.html`
- `dziekuje.html`, `en/thank-you.html` (po wysłaniu formularza)
- `_data/` — treści z panelu: teksty strony głównej (`strona_pl.yml`, `strona_en.yml`), zdjęcia w tle, sesje i ceny, Wyjaśnienia
- `assets/style.css`, `assets/main.js`, `assets/fonts/` (EB Garamond, zapasowo dla Palatino)
- `assets/img/` — zdjęcia do podmiany w panelu; `assets/techniczne/` — ich małe wersje (ta sama nazwa pliku), pierwszy ekran, film i `og.jpg`
- `robots.txt`, `sitemap.xml`, favicony w katalogu głównym

Podgląd: GitHub Pages (gałąź `main`, katalog główny).

Formularz otwiera pocztę klienta z gotową wiadomością na `info.animalsync@gmail.com` (`assets/main.js`). To rozwiązanie
przejściowe: FormSubmit, z którego strona korzystała, zniknął z internetu 30.12.2026. Po wyborze nowej usługi trzeba też
poprawić dopisek pod formularzem i punkt 8 polityki prywatności (PL i EN).

Płatności: linki Stripe wpisuje się w `_data/oferta.yml` (`stripe_pl`, `stripe_en`) i `_data/kurs.yml` (`stripe`) albo
w panelu. Jest link, przycisk prowadzi do płatności; nie ma, do formularza. Cena na stronie i w Stripe zmienia się osobno.

## Panel

Treści, ceny, zdjęcia i dokumenty edytuje się na https://app.pagescms.org (układ panelu: `.pages.yml`). Zapis w panelu od razu
publikuje stronę. Poza panelem zostają: pierwszy ekran i film, pola formularza, dodawanie nowych sesji.

## Domena

`animalsync.pl` jest zarejestrowana na aftermarket.pl i wskazuje na GitHub Pages (4 rekordy A, `www` jako CNAME na
`ruminsky.github.io`). Plik `CNAME` w katalogu głównym musi zostać, bez niego domena przestanie działać.
