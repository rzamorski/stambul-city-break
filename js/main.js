/* =========================================================
   Stambuł city break: tryb „Dziś” i daty wyjazdu
   Strona działa bez tego skryptu; on tylko dodaje wygodę.
   ========================================================= */

// >>> USTAW TUTAJ DATĘ PIERWSZEGO DNIA WYJAZDU (RRRR-MM-DD), np. "2027-04-15".
// Dopóki jest null, strona pokazuje „Termin: do ustalenia”.
const WYJAZD = { start: "2027-04-15", dni: 4 };

(function () {
  "use strict";

  const DZIEN_MS = 24 * 60 * 60 * 1000;
  const fmtKrotki = new Intl.DateTimeFormat("pl-PL", { weekday: "short", day: "numeric", month: "long" });
  const fmtDlugi = new Intl.DateTimeFormat("pl-PL", { day: "numeric", month: "long", year: "numeric" });

  // Data „dzisiaj” w czasie lokalnym telefonu, bez godzin.
  // Do testów: w konsoli ustaw localStorage.setItem("testDzis", "2027-04-16") i odśwież.
  function dzisiaj() {
    let test = null;
    try { test = localStorage.getItem("testDzis"); } catch (e) { /* tryb prywatny */ }
    const d = test ? naDate(test) : new Date();
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }

  function naDate(tekst) {
    const [r, m, d] = tekst.split("-").map(Number);
    return new Date(r, m - 1, d);
  }

  function dodajDni(data, n) {
    return new Date(data.getFullYear(), data.getMonth(), data.getDate() + n);
  }

  function dniOdmiana(n) {
    if (n === 1) return "dzień";
    return "dni";
  }

  const elStatus = document.querySelector("[data-status]");
  const elDaty = document.querySelectorAll("[data-daty-wyjazdu]");

  if (!WYJAZD.start) {
    elDaty.forEach(el => { el.textContent = "Termin: do ustalenia"; });
    if (elStatus) elStatus.hidden = true;
    return;
  }

  const start = naDate(WYJAZD.start);
  const koniec = dodajDni(start, WYJAZD.dni - 1);
  const dzis = dzisiaj();

  // Zakres dat w nagłówkach
  elDaty.forEach(el => {
    el.textContent = fmtDlugi.formatRange
      ? fmtDlugi.formatRange(start, koniec)
      : fmtDlugi.format(start) + " – " + fmtDlugi.format(koniec);
  });

  // Data przy każdym dniu: elementy z atrybutem data-data-dnia="1".."4"
  document.querySelectorAll("[data-data-dnia]").forEach(el => {
    const nr = Number(el.getAttribute("data-data-dnia"));
    el.textContent = (el.getAttribute("data-prefix") || "") + fmtKrotki.format(dodajDni(start, nr - 1));
  });

  const roznica = Math.round((dzis - start) / DZIEN_MS); // 0 = dzień 1
  const nrDzis = roznica + 1;

  // Podświetl bieżący dzień w dolnej nawigacji (na każdej stronie)
  if (roznica >= 0 && nrDzis <= WYJAZD.dni) {
    const link = document.querySelector('.nav a[href="dzien-' + nrDzis + '.html"]');
    if (link) link.classList.add("dzis-nav");
  }

  if (!elStatus) return;
  const tekst = elStatus.querySelector("[data-status-tekst]");
  const ikona = elStatus.querySelector("[data-status-ikona] use");
  const ustawIkone = id => { if (ikona) ikona.setAttribute("href", "img/ikony.svg#" + id); };

  if (roznica < 0) {
    const ile = -roznica;
    ustawIkone("samolot");
    if (ile === 1) {
      tekst.textContent = "Wylatujemy jutro!";
    } else {
      const liczba = document.createElement("span");
      liczba.className = "status__liczba";
      liczba.textContent = ile;
      tekst.replaceChildren(liczba, " " + dniOdmiana(ile) + " do wyjazdu");
    }
  } else if (nrDzis <= WYJAZD.dni) {
    ustawIkone("pinezka");
    tekst.textContent = "Dziś jest dzień " + nrDzis + " z " + WYJAZD.dni;
    const karta = document.querySelector('[data-dzien="' + nrDzis + '"]');
    if (karta) {
      karta.classList.add("dzis");
      karta.setAttribute("aria-label", (karta.textContent || "").trim().replace(/\s+/g, " ") + " (dziś)");
    }
  } else {
    ustawIkone("kalendarz");
    tekst.textContent = "Wyjazd za nami. Dzięki za wspólne dni!";
  }
  elStatus.hidden = false;
})();
