# Stambuł city break

Statyczna strona z planem 4-dniowego wyjazdu do Stambułu dla naszej grupy.
Czysty HTML, CSS i odrobina JavaScriptu: bez frameworków i bez budowania.

## Struktura

| Plik / katalog | Co zawiera |
| --- | --- |
| `index.html` | Strona główna: przegląd 4 dni, tryb „Dziś” |
| `dzien-1.html` … `dzien-4.html` | Plan dnia: miejsca w kolejności zwiedzania |
| `jedzenie.html` | Lokale z planu: adresy, telefony, oceny, ceny |
| `praktyczne.html` | Bilety, zachody słońca, transport, ekipy, numery alarmowe, pieniądze |
| `tresc/` | Teksty źródłowe w Markdownie: **źródło prawdy** |
| `css/style.css` | Wygląd (kolory, jasny i ciemny motyw) |
| `js/main.js` | Daty wyjazdu i tryb „Dziś” |
| `img/` | Zdjęcia z Wikimedia Commons (WebP, maks. ok. 200 KB, każde z `alt`; autorzy i licencje w `praktyczne.html#zdjecia`) oraz ikony `ikony.svg` |
| `_headers`, `robots.txt` | Blokada indeksowania przez wyszukiwarki |

## Jak zmienić treść

1. Popraw tekst w `tresc/` (format wpisu opisuje `tresc/README.md`).
2. Przenieś zmianę do odpowiedniego pliku `.html`.
3. Fakty, których nie sprawdziliśmy w źródle (godziny, ceny, adresy), oznacz plakietką
   `<span class="weryf">do weryfikacji</span>`, a sprawdzone: `<span class="weryf ok">stan na: 03.2027</span>`.

## Daty wyjazdu

Ustaw je w jednym miejscu, na górze `js/main.js`:

```js
const WYJAZD = { start: "2027-04-15", dni: 4 };
```

Strona główna sama pokaże odliczanie przed wyjazdem, a w trakcie podświetli bieżący dzień.

## Podgląd lokalny

```powershell
npx --yes serve -l 8080 .
```

Potem otwórz <http://localhost:8080> i sprawdź widok na szerokości ok. 375 px.

## Wdrożenie

Cloudflare Pages jest podpięte pod to repozytorium: każdy push na `main` publikuje stronę.
Ustawienia projektu w Cloudflare: framework **None**, build command **pusty**, output directory **/**.

## Prywatność

Strona jest dostępna dla każdego, kto ma link. **Nie umieszczamy** na niej nazwisk, telefonów,
numerów paszportów ani numerów rezerwacji. Takie dane trzymamy poza repozytorium.
