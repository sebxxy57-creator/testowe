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

Wybierz Add new project → Import a Git repository → GitHub → sebxxy57-creator/testowe.
Ustaw gałąź produkcyjną main. Katalog bazowy pozostaw pusty.
Plik netlify.toml definiuje polecenie node build.mjs i katalog dist.
Po połączeniu zmiany wysłane do main uruchomią wdrożenie. Przy pracy na gałęzi roboczej najpierw scal pull request do main.
Sprawdź wynik w Deploys. Lokalnie uruchom node build.mjs i python -m http.server 8000 --directory dist.

## Pliki

Strona w index.html zawiera style, skrypt, makietę i ilustracje w CSS.
W assets zachowano okładkę i trzy podglądy ze stron 4, 7 i 20. Nie zmieniono wyglądu strony, więc nadal korzysta z ilustracji CSS.
Katalog archiwum zawiera wcześniejszy HTML i opis jako materiały źródłowe. Brakuje oryginalnych oddzielnych styles.css i script.js tej wersji. Netlify nie publikuje archiwum.
Dodając nowe zasoby do strony, uwzględnij je też w build.mjs. Repozytorium jest publiczne. Nie zapisuj w nim sekretów ani pełnego produktu.

Pole productPrice nie steruje ceną w obecnym szablonie. Zmień ją w index.html oraz usuń komunikaty demonstracyjne w ofercie i FAQ po uruchomieniu sprzedaży.
