# AutoDrive – beadandó

**Indítás VS Code-ban:** File → Open Folder → ezt a mappát. Telepítsd a *Live Server* bővítményt
(a VS Code fel is ajánlja), majd jobb klikk az `index.html`-en → **Open with Live Server**.
(Bővítmény nélkül is működik: dupla katt az `index.html`-re.)

## Mappaszerkezet
```
index.html      Főoldal
flotta.html     Autók táblázatban
rolunk.html     Cégbemutató, GYIK
uralap.html     Igénylő űrlap
css/style.css   Közös stílusok
js/script.js    Saját JavaScript + jQuery kód
js/jquery-3.7.1.min.js
img/            Autóképek
```

## Követelmények – hol találhatók

### HTML
| Követelmény | Hol |
|---|---|
| div, span, p, címsorok | minden oldalon (pl. `index.html`: `.doboz`, `.kiemeles` span, h1–h3) |
| képek | `index.html` 8 autókártya, `flotta.html` táblázat, `rolunk.html` (telephely-illusztráció) |
| táblázat | `flotta.html` – `#auto-tabla` (10 autó) |
| linkek | menü, szövegközi linkek, `mailto:` a láblécben |
| egysoros szöveg | `uralap.html` – `#nev`, `#email` |
| többsoros szöveg | `uralap.html` – `#uzenet` (textarea) |
| checkbox | `uralap.html` – `#feltetel` |
| radio button | `uralap.html` – `igeny` (Kölcsönzés / Vásárlás) |
| színválasztó | `uralap.html` – `#szin` |
| dátumválasztó | `uralap.html` – `#datum` |
| gombok | Elküldöm (submit), Törlés (reset), Animáció; `index.html` feltételek gomb |
| számozott lista | `index.html` – „Hogyan működik?” (`ol`) |
| pontozott lista | `index.html` – „Miért minket válassz?”, `rolunk.html` – „Értékeink” (`ul`) |
| 4 HTML fájl | index, flotta, rolunk, uralap |

### CSS
| Követelmény | Hol |
|---|---|
| style attribútum | pl. `index.html` gomb és `main`, `flotta.html` megjegyzés, `uralap.html` checkbox címke |
| id szerinti formázás | `#fejlec`, `#menu`, `#auto-tabla`, `#siker`, `#lablec` … |
| osztály szerinti formázás | `.doboz`, `.racs`, `.auto-kartya`, `.gomb`, `.hibas`, `.hiba` … |
| táblázat | `#auto-tabla` (fejléc, cellák, hover) |
| menü | `#menu`, `#menu a`, `#menu a.aktiv` |
| háttérszín | `body`, `#fejlec`, `.oldalcim`, `#lablec` |
| linkek | `a`, `a:hover`, `a:visited` |
| űrlapelemek, gombok | `input`, `textarea`, `input[type="color"]`, `.gomb`, `.gomb-szurke`, `.gomb-sotet` |
| CSS fájl + `<style>` tag | `css/style.css` + mind a 4 HTML `<head>`-jében `<style>` blokk |

### JavaScript, jQuery (`js/script.js`)
| Követelmény | Hol |
|---|---|
| űrlap ellenőrzés | `$("#igenyles").submit(...)` – 6 szabály; hibánál a mező alá kiírja a hibát, és `.hibas` osztályt (piros keret) kap |
| animáció | `fadeIn` (címsor, kártyák, hibaüzenetek), `slideToggle` (feltételek, GYIK), `slideUp`/`slideDown` (űrlap ↔ összegzés), `animate` (autó az Animáció gombra) |
| kiválasztás tag alapján | `$("h1")`, `getElementsByTagName("tr")` |
| kiválasztás osztály alapján | `$(".auto-kartya")`, `$(".kerdes")`, `getElementsByClassName("ar")` |
| kiválasztás id alapján | `$("#menu a")`, `getElementById("auto-db")`, `$("#feltetel-gomb")` |
| új elem készítése | `document.createElement("p")` a láblécben, „Legolcsóbb!” `<span>`, hibaüzenet `<span>`-ok, összegző doboz tartalma |
| meglévő elem módosítása | aktív menüpont osztálya, `#auto-db` szövege, a feltételek gomb felirata |
