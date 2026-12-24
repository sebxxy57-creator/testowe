# Landing page — Matura z matematyki

Responsywna strona sprzedażowa jednego e-booka PDF, zbudowana w czystym HTML/CSS/JS.

## Uruchomienie lokalne

Otwórz `index.html` w przeglądarce albo uruchom prosty serwer w katalogu projektu:

```bash
python -m http.server 8000
```

Następnie przejdź pod `http://localhost:8000`.

## Konfiguracja płatności

Otwórz `config.js` i wpisz adres bezpiecznego checkoutu w `checkoutUrl`. Adres powinien prowadzić do produktu skonfigurowanego w Naffy, Easycart lub innej platformie, która obsługuje płatność oraz automatyczne dostarczenie pliku. Do projektu nie należy dodawać pełnego PDF.

W sekcji oferty należy także uzupełnić cenę w `index.html`.

## Przed publikacją

- Uzupełnij dane sprzedawcy i adres kontaktowy w stopce.
- Dodaj właściwy regulamin i politykę prywatności oraz informacje wymagane przy sprzedaży treści cyfrowych.
- Skonfiguruj platformę płatności i dostawy pliku.
- Wklej adres checkoutu do `config.js`.
- Zastąp placeholder ceny rzeczywistą ceną.
- Przetestuj zakup i dostarczenie produktu w trybie testowym platformy.

## Publikacja na Netlify

Przeciągnij cały folder projektu do Netlify Drop lub podłącz repozytorium Git. Plik `netlify.toml` wskazuje katalog publikacji `.`. Nie publikuj pliku pełnego e-booka.

## Zawartość

- `index.html` — treść strony i sekcje sprzedażowe
- `styles.css` — wygląd, responsywność i ograniczenie animacji dla `prefers-reduced-motion`
- `script.js` — menu mobilne, animacje wejścia, FAQ (natywne details) i obsługa przycisku zakupu
- `config.js` — miejsce na adres koszyka
- `assets/` — mockup i trzy wybrane strony demonstracyjne oraz rzeczywista okładka
