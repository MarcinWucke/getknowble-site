# Zasady projektu

To repo to strona getknowble.com (marka Knowble). Pliki z szablonu `web-starter`
(skille, ten plik, `BRIEF.md`, `docs/`) dodano tu do przebudowy strony. Użytkownik pisze po polsku: odpowiadaj po polsku.

## To repo (getknowble.com)

- Strona jest budowana całkowicie od nowa w React (Next.js, eksport statyczny) na gałęzi
  `redesign`. Ze starej strony zostaje tylko logo (`assets/img/knowble-*.svg`).
  Stare pliki HTML na `main` to obecna strona produkcyjna: nie bierz z nich wyglądu,
  układu ani tekstów.
- Wygląd, układ, fonty, kolory i teksty projektujemy od zera ze skillami
  (Impeccable, Taste, Frontend Design, UI UX Pro Max, GSAP, Three.js, Emil Kowalski, MengTo).
- Hosting zostaje na GitHub Pages z domeną getknowble.com. Po przejściu na Next.js
  wdrożenie idzie przez GitHub Actions, które publikują tylko zbudowany folder `out/`.
  Źródło Pages przełącza się na „GitHub Actions” dopiero przy podmianie strony.
- Każda zmiana na `main` trafia na żywą stronę: nie scalaj bez wyraźnej zgody Marcina.
  Nie usuwaj pliku `CNAME` (domena).
- Repo jest publiczne: `.claude/skills/` jest w `.gitignore`, skille kopiuje się lokalnie
  z `web-starter` (`docs/instalacja-skilli.md`). Nie wpisuj do repo nic poufnego.
- Treść strony po angielsku (twórcy i ich odbiorcy, rynek USA). Rozmowa z Marcinem po polsku.
- Fakty biznesowe (udział twórcy, koszty, liczba badań, warunki współpracy) bierz
  tylko z `BRIEF.md` albo od Marcina. Nie wymyślaj liczb.

## Organizacja

- Opis marki i zakresu strony jest w `BRIEF.md`. Przeczytaj go przed każdą większą pracą.
  Jeśli jest pusty, najpierw zadaj pytania potrzebne do jego uzupełnienia.
- Skille projektu są w `.claude/skills/`. Nie modyfikuj ich zawartości.

## Proces pracy nad stroną

1. Przeczytaj `BRIEF.md` i stronę-inspirację, jeśli jest podana.
   Ucz się z niej fontów, kolorów, odstępów i ruchu, nie kopiuj treści ani marki.
2. Zanim napiszesz kod, pokaż krótki plan projektu: font nagłówkowy i tekstowy,
   4–6 kolorów, układ każdej sekcji i jeden wyróżniający moment strony.
   Poczekaj na akceptację.
3. Buduj dopiero po akceptacji planu.
4. Po zbudowaniu zrób przegląd projektu (np. skillem Impeccable, jeśli jest
   zainstalowany), popraw znalezione problemy i pokaż zrzuty ekranu w szerokości
   desktop i telefon.
5. Przed oddaniem przejdź `docs/checklista.md`.

## Zasady jakości

- Tylko prawdziwe zdjęcia albo wyraźne placeholdery do podmiany.
- Żadnych wymyślonych logotypów, liczb, opinii klientów ani nagród.
- Animacje tylko tam, gdzie coś wnoszą; zawsze respektuj `prefers-reduced-motion`.
- Strona musi dobrze wyglądać i działać płynnie na telefonie.
- Unikaj typowego „wyglądu AI”: fioletowych gradientów, wycentrowanego nagłówka
  z trzema identycznymi kartami, generycznych ikon.
- Do animacji scrolla używaj aktualnego API GSAP; do 3D Three.js lub komponentów ThreeUI.

## ThreeUI (biblioteka sekcji 3D)

- ThreeUI (threeui.com, github.com/MengTo/threeui) to gotowe sekcje 3D, tła i landing page
  dla React. To nie skill, więc nie ma go w `.claude/skills/`.
- Gdy strona jest w React: po utworzeniu projektu (Vite / Next.js) zainstaluj
  `npm install @designcodeio/threeui`, jeśli strona ma mieć element 3D.
- Gdy użytkownik poda link do sekcji z threeui.com, wstaw ją do strony przez ten pakiet
  i dopasuj kolory, fonty i odstępy do planu projektu.
- Proponuj ThreeUI, gdy brief pasuje do 3D hero lub tła pierwszej sekcji.

## Skille MengTo (efekty)

- W szablonie jest tylko kilka uniwersalnych skilli MengTo. Pełna lista ok. 277 jest
  w github.com/MengTo/Skills, a wybrane pod strony www opisuje `docs/mengto-skille.md`.
- Gdy plan strony zakłada konkretny efekt (np. reveal przy scrollu, tło WebGL, szkło),
  sprawdź `docs/mengto-skille.md` i zaproponuj doinstalowanie jednego pasującego skilla
  komendą `npx skills add MengTo/Skills --skill <nazwa>` (zakres Project). Nie instaluj
  wszystkich naraz.

## Git

- Pracuj na gałęzi `redesign` (lub `feat/<opis>` od niej); nie pushuj bezpośrednio na `main`
  bez prośby użytkownika.
- Nie commituj sekretów ani plików `.env`.
