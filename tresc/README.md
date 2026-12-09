# Treść źródłowa

Pliki w tym katalogu są **źródłem prawdy**. Najpierw zmieniamy tekst tutaj, dopiero potem HTML.

| Plik | Co zawiera | Strony |
|---|---|---|
| `plan.md` | harmonogram dni (godziny, koszty), lokale, bilety, zachody słońca, sprawy do ustalenia | `dzien-1..4.html`, `jedzenie.html`, `praktyczne.html` |
| `miejsca.md` | opisy i historia zabytków z harmonogramu | karty miejsc na stronach dni |
| `praktyczne.md` | transport, pieniądze, ekipy, numery alarmowe | `praktyczne.html` |

## Format wpisu w `miejsca.md`

```markdown
## slug (to samo co id karty w HTML, np. hagia-sophia)

- nazwa: Hagia Sophia
- tr: Ayasofya
- czas: ok. 1 h
- godziny: ... [do weryfikacji]
- bilety: ... [do weryfikacji]
- dojazd: ...
- mapa: zapytanie do Google Maps, np. Hagia Sophia Istanbul
- foto: nazwa zdjęcia z img/ bez końcówki, np. hagia-sophia (puste = bez zdjęcia)

### Opis
3–5 zdań: co to jest i dlaczego warto.

### Historia
Kluczowe zabytki: 20–30 zdań w kilku akapitach. Mniejsze miejsca: 2–5 zdań.
```

## Zasady

- Nazwy: polska nazwa, a w nawiasie oryginał turecki, np. Hagia Sophia (Ayasofya).
- Godziny, ceny i adresy bez sprawdzonego źródła oznaczamy `[do weryfikacji]`.
- Przy cenie i dacie podajemy, kiedy informacja była aktualna (obecnie: stan na 12.2026, 1 € ≈ 50 TL).
- Żadnych danych osobowych uczestników ani szczegółów rezerwacji (kto, numery, nazwiska).
