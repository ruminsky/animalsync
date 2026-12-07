# AnimalSync — strona www

Statyczna strona (HTML + CSS + odrobina JS, bez bibliotek i bez budowania).

- `index.html` — wersja polska, `en/index.html` — wersja angielska
- `regulamin.html`, `polityka-prywatnosci.html` + tłumaczenia `en/terms.html`, `en/privacy.html`
- `dziekuje.html`, `en/thank-you.html` (po wysłaniu formularza)
- `assets/style.css`, `assets/main.js`, `assets/img/` (WebP; `og.jpg` zostaje JPEG dla Facebooka), `assets/fonts/` (Jost, Cormorant Garamond z Fontsource, licencja OFL)
- `robots.txt`, `sitemap.xml`, favicony w katalogu głównym

Podgląd: GitHub Pages (gałąź `main`, katalog główny).

Formularz wysyła zgłoszenia przez FormSubmit na `animalsync@icloud.com`. Pierwsze wysłanie przychodzi jako
mail aktywacyjny od FormSubmit; trzeba w nim kliknąć „Activate”. Dopiero potem zgłoszenia trafiają do skrzynki.

## Start na docelowej domenie

1. Zamień `https://ruminsky.github.io/animalsync/` na adres domeny we wszystkich plikach (`grep -rl` + `sed`).
2. Usuń `<meta name="robots" content="noindex">` z `index.html` i `en/index.html` (strony prawne i podziękowania zostają bez indeksowania).
3. Uzupełnij `[dane firmy]` w regulaminie i polityce (PL i EN), usuń zaznaczenia `[do sprawdzenia z prawnikiem]` po akceptacji prawnika, dodaj link do Instagrama w Kontakcie i w danych strukturalnych (`sameAs`).
4. Zgłoś `sitemap.xml` w Google Search Console.
