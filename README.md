# Matura z matematyki — landing page

Responsywna strona sprzedażowa jednego e-booka PDF, zbudowana w HTML/CSS/JS (bez frameworka).

## Uruchomienie
Otwórz `index.html` lokalnie lub uruchom `python -m http.server 8000`.

## Konfiguracja płatności
1. Utwórz produkt w Naffy, Easycart lub innej platformie, ustaw cenę, płatności i automatyczną dostawę.
2. Wklej adres checkoutu do `config.js` w polu `checkoutUrl`.
3. Uzupełnij cenę w sekcji oferty w `index.html`.
4. Przetestuj zakup i dostawę na platformie.

Bez adresu checkoutu przycisk Kup teraz wyświetla informację demonstracyjną — nie symuluje płatności. Pełny PDF nie jest i nie powinien być publikowany w tym repozytorium.

## Przed publikacją
- Uzupełnij dane sprzedawcy, kontakt, regulamin, politykę prywatności i informacje wymagane przy sprzedaży treści cyfrowych.
- Sprawdź zgodność opisu, ceny i warunków dostawy z ofertą na platformie.
- Zweryfikuj stronę na telefonie i komputerze.

## Netlify
Podłącz repozytorium do Netlify. Plik `netlify.toml` ustawia katalog publikacji na root repozytorium.

## Zawartość
- `index.html` — cała strona, style, skrypt, mockup i demonstracyjne wizualizacje stron
- `config.js` — adres checkoutu i pole ceny
- `netlify.toml` — ustawienia publikacji
