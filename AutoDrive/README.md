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
| div, span, p, címsorok | minden oldalon (pl. `index.html`: `.box`, `.highlight` span, h1–h3) |
| képek | `index.html` 8 autókártya, `flotta.html` táblázat, `rolunk.html` (telephely-illusztráció) |
| táblázat | `flotta.html` – `#car-table` (10 autó) |
| linkek | menü, szövegközi linkek, `mailto:` a láblécben |
| egysoros szöveg | `uralap.html` – `#name`, `#email` |
| többsoros szöveg | `uralap.html` – `#message` (textarea) |
| checkbox | `uralap.html` – `#accept-terms` |
| radio button | `uralap.html` – `request-type` (Kölcsönzés / Vásárlás) |
| színválasztó | `uralap.html` – `#color` |
| dátumválasztó | `uralap.html` – `#date` |
| gombok | Elküldöm (submit), Törlés (reset), Animáció; `index.html` feltételek gomb |
| számozott lista | `index.html` – „Hogyan működik?” (`ol`) |
| pontozott lista | `index.html` – „Miért minket válassz?”, `rolunk.html` – „Értékeink” (`ul`) |
| 4 HTML fájl | index, flotta, rolunk, uralap |

### CSS
| Követelmény | Hol |
|---|---|
| style attribútum | pl. `index.html` gomb és `main`, `flotta.html` megjegyzés, `uralap.html` checkbox címke |
| id szerinti formázás | `#header`, `#menu`, `#car-table`, `#success`, `#footer` … |
| osztály szerinti formázás | `.box`, `.grid`, `.car-card`, `.btn`, `.invalid`, `.error` … |
| táblázat | `#car-table` (fejléc, cellák, hover) |
| menü | `#menu`, `#menu a`, `#menu a.aktiv` |
| háttérszín | `body`, `#header`, `.page-title`, `#footer` |
| linkek | `a`, `a:hover`, `a:visited` |
| űrlapelemek, gombok | `input`, `textarea`, `input[type="color"]`, `.btn`, `.btn-gray`, `.btn-dark` |
| CSS fájl + `<style>` tag | `css/style.css` + mind a 4 HTML `<head>`-jében `<style>` blokk |

### JavaScript, jQuery (`js/script.js`)
| Követelmény | Hol |
|---|---|
| űrlap ellenőrzés | `$("#request-form").submit(...)` – 6 szabály; hibánál a mező alá kiírja a hibát, és `.invalid` osztályt (piros keret) kap |
| animáció | `fadeIn` (címsor, kártyák, hibaüzenetek), `slideToggle` (feltételek, GYIK), `slideUp`/`slideDown` (űrlap ↔ összegzés), `animate` (autó az Animáció gombra) |
| kiválasztás tag alapján | `$("h1")`, `getElementsByTagName("tr")` |
| kiválasztás osztály alapján | `$(".car-card")`, `$(".question")`, `getElementsByClassName("price")` |
| kiválasztás id alapján | `$("#menu a")`, `getElementById("car-count")`, `$("#terms-btn")` |
| új elem készítése | `document.createElement("p")` a láblécben, „Legolcsóbb!” `<span>`, hibaüzenet `<span>`-ok, összegző doboz tartalma |
| meglévő elem módosítása | aktív menüpont osztálya, `#car-count` szövege, a feltételek gomb felirata |
