# Stambuł city break: strona dla grupy

## Cel projektu
Prosta ale nowoczesna strona internetowa z planem 4-dniowego wyjazdu do Stambułu dla ok. 14 osób.
Odbiorcy: znajomi z grupy, którzy będą otwierać ją głównie na telefonie, w trakcie zwiedzania.

## Zawartość strony
- Plan 4 dni, w każdym dniu lista miejsc w kolejności zwiedzania
- Przy każdym miejscu: krótki opis, krótka historia, polecajki gastronomiczne w pobliżu, konkretne wskazówki (godziny, bilety, dojazd)
- Sekcja praktyczna dla grupy: transport, rezerwacje, podział na mniejsze ekipy, numery alarmowe, waluta, napiwki
- Strona w całości po polsku

## Stos technologiczny
- Czysty HTML, CSS i odrobina JavaScriptu, bez frameworków i bez kroku budowania
- Strona statyczna, hosting: Cloudflare Pages, wdrożenie automatyczne po pushu na gałąź `main`

## Struktura plików
- `index.html`: strona główna z przeglądem 4 dni
- `dzien-1.html` ... `dzien-4.html`: plan poszczególnych dni
- `praktyczne.html`: informacje dla grupy
- `tresc/`: teksty źródłowe w Markdownie, to one są źródłem prawdy
- `css/style.css`, `img/`: wygląd i zdjęcia

## Zasady pracy
- Najpierw edytuj treść w `tresc/`, dopiero potem aktualizuj HTML
- Układ projektuj najpierw na telefon (mobile first), sprawdzaj szerokość ok. 375 px
- Duże, czytelne przyciski, bez drobnego tekstu; strona musi działać przy słabym internecie
- Zdjęcia kompresuj (maks. ok. 200 KB każde), każde z opisem `alt`
- Nie wymyślaj faktów: godziny otwarcia, ceny i adresy oznaczaj jako "do weryfikacji", dopóki nie zostaną sprawdzone w źródle
- Przy dacie i cenie podawaj, kiedy dana informacja była aktualna

## Styl
- Ton: życzliwy, rzeczowy, bez zbędnego patosu
- Opisy miejsc: 3–5 zdań
- Historia: 20–30 zdań tylko dla kluczowych zabytków historycznych miasta (np. Hagia Sophia, Topkapı, Wielki Bazar); dla mniejszych miejsc 2–5 zdań
- Jedna konwencja nazw: polskie nazwy z oryginałem tureckim w nawiasie (np. Hagia Sophia (Ayasofya))

## Git
- Małe commity z opisem po polsku, jedna zmiana logiczna na commit
- Przed pushem otwórz podgląd lokalny i sprawdź, czy strona się wyświetla
- Nie commituj plików z danymi osobistymi uczestników (telefony, numery paszportów, rezerwacje)

## Ważne
- Strona jest publicznie dostępna po linku, więc nie umieszczaj na niej prywatnych danych grupy
- Dodaj `noindex`, żeby strona nie trafiła do wyszukiwarek
