/* =========================================================
   Stambuł city break: tryb „Dziś” i daty wyjazdu
   Strona działa bez tego skryptu; on tylko dodaje wygodę.
   ========================================================= */

// >>> USTAW TUTAJ DATĘ PIERWSZEGO DNIA WYJAZDU (RRRR-MM-DD), np. "2027-04-15".
// Dopóki jest null, strona pokazuje „Termin: do ustalenia”.
const WYJAZD = { start: null, dni: 4 };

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
    el.textContent = fmtKrotki.format(start).replace(/\.$/, "") + " – " + fmtDlugi.format(koniec);
  });

  // Data przy każdym dniu: elementy z atrybutem data-data-dnia="1".."4"
  document.querySelectorAll("[data-data-dnia]").forEach(el => {
    const nr = Number(el.getAttribute("data-data-dnia"));
    el.textContent = (el.getAttribute("data-prefix") || "") + fmtKrotki.format(dodajDni(start, nr - 1));
  });

  const roznica = Math.round((dzis - start) / DZIEN_MS); // 0 = dzień 1
  const nrDzis = roznica + 1;

  if (!elStatus) return;
  const tekst = elStatus.querySelector("[data-status-tekst]");
  const ikona = elStatus.querySelector("[data-status-ikona]");

  if (roznica < 0) {
    const ile = -roznica;
    ikona.textContent = "✈️";
    tekst.textContent = ile === 1 ? "Wylatujemy jutro!" : "Do wyjazdu: " + ile + " " + dniOdmiana(ile);
  } else if (nrDzis <= WYJAZD.dni) {
    ikona.textContent = "📍";
    tekst.textContent = "Dziś jest dzień " + nrDzis + " z " + WYJAZD.dni;
    const karta = document.querySelector('[data-dzien="' + nrDzis + '"]');
    if (karta) {
      karta.classList.add("dzis");
      karta.setAttribute("aria-label", (karta.textContent || "").trim().replace(/\s+/g, " ") + " (dziś)");
      if (window.scrollY < 10) {
        karta.scrollIntoView({ block: "center", behavior: "smooth" });
      }
    }
    // Podświetl też dzień w dolnej nawigacji
    const link = document.querySelector('.nav a[href="dzien-' + nrDzis + '.html"] .nav__ikona');
    if (link) link.style.outline = "2px solid var(--gold)";
  } else {
    ikona.textContent = "🌙";
    tekst.textContent = "Wyjazd za nami. Dzięki za wspólne dni!";
  }
  elStatus.hidden = false;
})();
