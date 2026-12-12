# Fidens.pl - Projekt strony

## Cel projektu
Strona dla brokera/dealera leasingowego (auta osobowe, ciezarowe, maszyny budowlane, pawilony).
Klienci wchodza glownie z social mediow -> mobile pierwszy priorytet.

## Stack techniczny
- **Next.js 16** (App Router, Turbopack) + TypeScript + Tailwind v4
- **Supabase** - baza danych (Postgres), Auth (panel admina), Storage (zdjecia)
- **Vercel** - hosting -> fidens.pl (+ Vercel Cron Jobs dla synchronizacji OtoMoto)
- **Resend** - wysylka maili DZIALA (powiadomienia o nowych zapytaniach). Docelowo: mailing
  do osob z marketing_consent=true.

## Repo i srodowisko
- **GitHub:** github.com/pziolkowski1211/fidens
- **Lokalne:** C:\Users\pziol\fidens
- **Edytor:** VS Code
- **Terminal:** PowerShell
- **Hostname dev (mobile testy):** npx next dev -H 0.0.0.0

## Klucze i sekrety
Plik .env.local (NIE w gitu) zawiera:
- NEXT_PUBLIC_SUPABASE_URL - https://mglgfsaimktblkzjkmfg.supabase.co
- NEXT_PUBLIC_SUPABASE_ANON_KEY - sb_publishable_LgsGRj9uVhBigrIXMPY5Rw_89VdFLlN
- RESEND_API_KEY - uzywany w app/kontakt/actions.ts
- SUPABASE_SERVICE_ROLE_KEY - klucz z pelnym dostepem pomijajacym RLS, uzywany
  WYLACZNIE server-side (lib/supabase/service.ts -> createServiceClient()).
  Odkryty 01.09, dodany na Vercel 26.08 (prawdopodobnie do cron joba OtoMoto),
  wczesniej NIEUDOKUMENTOWANY - NIGDY nie importowac w komponentach klienckich.

Te same klucze sa dodane na Vercel (Environment Variables -> Production/Preview/Development).

## Identyfikacja wizualna
- **Granat (primary):** #1B2A4A
- **Pomaranczowy (accent):** #F0A500
- **Tlo jasne:** #f8f9fb
- **Bordery:** #e8eaed
- **Logo jasne (na ciemne tlo):** public/jasne.png
- **Logo ciemne (na jasne tlo):** public/ciemne.png

## Struktura folderow

fidens/
- app/
  - components/
    - Navbar.tsx (nawigacja desktop/mobile + hamburger, STICKY - sticky top-0 z-50)
    - SearchAutocomplete.tsx (wyszukiwarka z autocomplete)
    - Carousel.tsx (karuzela zdjec + lightbox, uzywana tez przez pawilony)
    - LeasingCalculator.tsx (kalkulator dla POJAZDOW, prop opcjonalny ctaLabel)
    - PawilonCalculator.tsx (ODDZIELNY kalkulator dla PAWILONOW - bez wykupu, leasing
      operacyjny tylko 48/60 msc)
    - ImageUploader.tsx (upload/reorder/cover/delete zdjec w panelu admina + import z OtoMoto)
    - ConfirmDialog.tsx (modal potwierdzenia - uzywany przy usuwaniu ogloszen; przycisk
      potwierdzenia ma domyslny tekst "Usun" (confirmLabel), NIE mylic z przyciskiem
      wyzwalajacym ktory bywa nazwany inaczej np. "Usun ogloszenie")
  - admin/
    - layout.tsx (naglowek z linkami Ogloszenia/Zapytania + Wyloguj - POPRAWIONA 30.08:
      brakowalo polskiego znaku "l z kreska" w slowie "Ogloszenia" w tablicy links[])
    - login/ (logowanie admina przez Supabase Auth)
    - ogloszenia/ (lista + CRUD)
      - otomoto-actions.ts (TYLKO importOtomotoListing - dane tekstowe, LEKKI, bez sharp)
      - otomoto-photos-actions.ts (TYLKO importOtomotoPhotos - import zdjec, uzywa sharp)
      - nowe/ (formularz dodawania, import OtoMoto, toolbar Bold/Lista, layout.tsx z maxDuration=30)
      - [id]/ (edycja, te same funkcje co nowe/, layout.tsx z maxDuration=30)
    - zapytania/ (lista contact_requests, oznaczanie przeczytane/notatki/usuwanie)
      - TODO: dodac widoczny znacznik marketing_consent przy kazdym zapytaniu
  - api/
    - cron/
      - otomoto-sync/route.ts (codzienna synchronizacja o 3:00 - dezaktywuje znikniete ogloszenia)
  - ogloszenia/
    - page.tsx (lista ogloszen z filtrami z URL + cover images, hover: zoom zdjecia + uniesienie karty)
    - [slug]/
      - page.tsx (strona pojedynczego ogloszenia: tytul -> karuzela -> Dane pojazdu -> Opis
        (renderowany z Markdown) -> LeasingCalculator)
  - pawilony/
    - page.tsx (lista realizacji - na sztywno w kodzie, NIE w bazie danych. Naglowek "Pawilony
      i kontenery na zamowienie", 5 realizacji + kafelek "Twoj wlasny projekt" z CTA do /kontakt.
      Karty: znaczek kategorii na zdjeciu, ikonki wymiary/powierzchnia, plakietka ceny,
      hover zoom+uniesienie)
    - domek-caloroczny-35m2-z-antresola/ (REALNE dane: cena 158 000 zl, 6 zdjec)
    - dom-modulowy-40m2-10x4m/ (PLACEHOLDER cena/opis/wyposazenie, 6 zdjec - UWAGA: pliki
      zdjec sa obecnie uszkodzone/puste, patrz sekcja "Testy regresyjne")
    - pawilon-biurowy-24m2-8x3m/ (PLACEHOLDER cena/opis/wyposazenie, 9 zdjec)
    - pawilon-gastronomiczny-18m2-6x3m/ (PLACEHOLDER cena/opis/wyposazenie, 4 zdjecia)
    - domek-modulowy-42m2-elewacja-palisandrowa/ (PLACEHOLDER cena/opis/wyposazenie, 5 zdjec)
  - o-nas/
    - page.tsx (strona "Dlaczego Fidens?" - zaufanie, benefity, CTA)
  - leasing/
    - page.tsx (strona "Leasing dla firm" - edukacyjna, VAT-23 vs VAT-marza, proces)
  - regulamin/
    - page.tsx (regulamin serwisu - szkic z placeholderami danych spolki)
  - polityka/
    - page.tsx (polityka prywatnosci - szkic z placeholderami danych spolki)
    - TODO: dopisac sekcje o zgodzie marketingowej
  - kontakt/
    - page.tsx (Suspense wrapper)
    - KontaktForm.tsx (Navbar + formularz + stopka, checkbox marketing_consent widoczny
      zolty box, NIE pre-checked, ukryte pole honeypot "website" - patrz nizej)
    - actions.ts (Server Action submitContactForm - zapisuje do Supabase + Resend,
      sprawdza honeypot jako pierwszy krok)
  - favicon.ico
  - globals.css (cursor:pointer na suwakach input[type=range])
  - layout.tsx
  - page.tsx (strona glowna, hover: zoom zdjecia + uniesienie karty na "Ogloszenie tygodnia"
    i "Najnowsze oferty")
- lib/
  - supabase/
    - client.ts, server.ts
    - service.ts (createServiceClient() - klient z SUPABASE_SERVICE_ROLE_KEY, pomija RLS,
      TYLKO server-side, np. cron OtoMoto)
    - types.ts (typy TS dla bazy - AKTUALIZOWAC przy KAZDEJ zmianie schematu w Supabase!)
  - kontakt/
    - validate.ts (walidacja serwerowa formularza kontaktowego - imie, telefon PL,
      email, suma kontrolna NIP, dlugosc wiadomosci; zwraca ktore pole zawiodlo)
  - leasing/
    - calculator.ts (wspolny wzor raty - LeasingCalculator, PawilonCalculator, karty ogloszen)
  - otomoto/
    - scraper.ts (import danych z OtoMoto)
  - vehicles/
    - catalog.ts (statyczna lista marek/modeli)
- public/
  - jasne.png, ciemne.png
  - pawilony/ (5 podfolderow ze zdjeciami statycznymi, NIE Supabase Storage)
- tests/
  - helpers.ts (funkcja loginAsAdmin())
  - navbar.spec.ts, homepage.spec.ts, ogloszenia-list.spec.ts, ogloszenie-detail.spec.ts,
    kontakt.spec.ts, admin-login.spec.ts, admin-crud.spec.ts, pawilony.spec.ts,
    static-pages.spec.ts
  - playwright.config.ts (w katalogu glownym, nie w tests/)
- .env.local, .env.test (oba POZA GITEM), vercel.json, playwright.config.ts,
  next.config.ts (ma serverExternalPackages: ["sharp"])
- PROJEKT.md, AGENTS.md, CLAUDE.md

## Schemat bazy Supabase
WAZNE: kazda zmiana schematu (SQL Editor w Supabase) MUSI byc odzwierciedlona w
lib/supabase/types.ts, inaczej build TypeScript sie wywali.

### listings (ogloszenia)
id, title, slug, vehicle_type ('osobowe'|'ciezarowe'|'maszyna'), status, brand, model, variant,
year, mileage_km, mileage_hours, fuel, transmission, power_hp, engine_cc, color, country_origin,
price_pln, leasing_rate_pln, leasing_initial_pct, leasing_months, leasing_residual_pct,
is_featured, badge, otomoto_url, otomoto_id, description, location_city, vat_type, search_vector

### listing_images
id, listing_id (FK), storage_path, url, position, is_cover

### contact_requests
id, listing_id (FK, nullable), name, phone, email, leasing_initial_pct, leasing_months,
leasing_residual_pct, marketing_consent (boolean, DODANE), is_read, notes,
ip_address (text, DODANE 01.09 - rate-limit po IP, max 3 zgloszenia / 10 min)

### Storage bucket
listing-images - publiczny odczyt, upload tylko admin. UWAGA: zdjecia PAWILONOW sa statyczne
w public/pawilony/, NIE w tym bucketcie.

### RLS policies
Public: SELECT na active listings + images, INSERT na contact_requests.
Authenticated (admin): pelny dostep.

ZWERYFIKOWANE 31.08 (audyt bezpieczenstwa): rowsecurity=true na wszystkich 3 tabelach.
Test w oknie incognito na /rest/v1/contact_requests?select=*&apikey=ANON_KEY zwraca
pusta tablice [] - anon NIE ma dostepu do danych klientow. Polityki "Admin full access"
maja warunek auth.role() = authenticated (mimo ze w kolumnie roles widnieje {public},
faktyczny dostep jest ograniczony przez warunek USING). Wszystko poprawnie skonfigurowane,
brak wycieku danych.

## Decyzje produktowe (zatwierdzone z klientem)

### Kalkulator leasingu (pojazdy)
- VAT-marza: zawsze pozyczka (bez wykupu)
- VAT-23: wybor Leasing operacyjny (wykup, cena netto) / Pozyczka (bez wykupu, cena brutto)
- APR 5,4%-7,3%, wplata 0-45%, okres 24-72 msc, prop ctaLabel opcjonalny na przycisku

### PAWILONY - kompletna sekcja (ZROBIONA)
Osobna zakladka w Navbarze. Male realizacje na sztywno w kodzie (NIE baza, NIE panel admina -
klient chcial prostote, rzadko zmienia). Kazda realizacja to osobny statyczny route.

**Finansowanie pawilonow (INNE niz pojazdy!):**
- Leasing operacyjny: TYLKO 48 lub 60 miesiecy (przyciski, nie suwak), NIGDY bez wykupu w sensie
  odwrotnym - a raczej: leasing operacyjny pawilonow ZAWSZE bez wykupu (w przeciwienstwie do
  pojazdow, gdzie leasing operacyjny ZAWSZE ma wykup). Cena mimo to liczona od NETTO.
- Pozyczka: bez zmian (24-72 msc suwak, cena brutto, bez wykupu)
- "Leasing finansowy" ROZWAZANY i ODRZUCONY - matematycznie identyczny z pozyczka, zbedny

**5 realizacji (stan na dzisiaj):**
1. Domek caloroczny 35m2 z antresola (10x3,5m) - REALNE dane, cena 158 000 zl brutto, 6 zdjec
2. Dom modulowy 40m2 (10x4m) - GOTOWE, 147 000 zl brutto, 5 zdjec
3. Pawilon modulowy 24m2 (8x3m) - GOTOWE, 83 000 zl brutto, 7 zdjec (dawniej "biurowy")
4. Pawilon gastronomiczny 18m2 (6x3m) - GOTOWE, 42 000 zl brutto, 4 zdjecia
5. Domek modulowy 42m2 (7x6m) - GOTOWE, 173 000 zl brutto, 5 zdjec (bez "elewacja palisandrowa" w nazwie)

**WAZNE - strona /pawilony NIE JEST jeszcze promowana/znana klientom** (potwierdzone przez
klienta), dlatego placeholdery cen sa akceptowalne tymczasowo - ale PRZED promowaniem strony
TRZEBA uzupelnic wszystkie 4 nowe realizacje: realna cena, opis, lista wyposazenia,
zastosowania. Kazdy placeholder oznaczony zoltym tlem (#FFF3B0) i tekstem
"[DO UZUPELNIENIA...]" - latwo znalezc przez wyszukanie "DO UZUPEŁNIENIA" lub "placeholder"
w folderze app/pawilony.

**Design kart na liscie /pawilony (i powielony na /ogloszenia + strona glowna):**
- Znaczek kategorii (granatowa plakietka) w lewym gornym rogu zdjecia
- Ikonki (linijka/kwadrat) przy wymiary/powierzchnia zamiast suchego tekstu
- Cena jako wyrozniona "plakietka" z tlem (zolte dla placeholder, jasnozolte dla realnej)
- Hover: cala karta "grupa" (className="group"), zdjecie sie powieksza
  (group-hover:scale-110 transition-transform duration-500), karta sie unosi
  (hover:-translate-y-1 transition-all duration-300) + cien (hover:shadow-lg)
- TEN SAM wzorzec hover zastosowany tez na kartach /ogloszenia i stronie glownej
  (Ogloszenie tygodnia + Najnowsze oferty) dla spojnosci wizualnej calego serwisu

### Formatowanie opisu ogloszen (Markdown)
Wlasny, lekki parser (bez biblioteki). Obslugiwane: naglowki # ## ###, **pogrubienie**,
listy "- "/"* ", linia poziona --- lub ***, calkowicie pogrubiona linia z dwukropkiem
tez jako naglowek. Funkcje renderDescription + parseInlineBold w app/ogloszenia/[slug]/page.tsx.
Przyciski "B"/"Lista" w panelu admina (oba formularze).

### Zgoda marketingowa
Checkbox w /kontakt (wyrazny, zolte tlo, NIE pre-checked - wymog RODO art. 7 ust. 4 +
Prawo telekomunikacyjne art. 172). Kolumna marketing_consent w bazie. Zapis dziala.
TODO: badge w /admin/zapytania, sekcja w Polityce Prywatnosci.

### Podmiot prawny
Regulamin/Polityka na spolke z o.o. (jeszcze niezalozona), nie na obecna JDG.

### Audyt bezpieczenstwa (31.08) - co zrobione, co odlozone
Otrzymany raport audytu kodu (53 pliki) wskazal szereg problemow. Piotr zdecydowal
ktore naprawiac teraz, a ktore przy przejsciu na "live z reklama":

ODLOZONE na pozniej (swiadoma decyzja Piotra, 31.08):
- Fikcyjne opinie klientow na stronie glownej (app/page.tsx) - do usuniecia/zastapienia
  prawdziwymi
- Dane administratora/spolki w regulaminie i polityce prywatnosci - placeholdery
  zostana przed przejsciem live
- Zdjecia 4 z 5 pawilonow (brakujace pliki) - zostana dodane pozniej
- SSRF w walidacji URL OtoMoto (url.includes("otomoto.pl") zamiast parsowania URL)
- Reszta listy z audytu: patrz RAPORT-AUDYT-FIDENS.md (przeslany 31.08) sekcja 7

ZROBIONE 01.09 (sesja naprawcza po audycie):
- Sharp: potwierdzono ze blad ERR_DLOPEN_FAILED w sharp 0.35.x na Vercel/Turbopack
  NADAL jest otwarty i niezalatany (github.com/lovell/sharp/issues/4567, brak
  odpowiedzi maintainera). Podatnosci HIGH (GHSA-f88m-g3jw-g9cj) nie maja patcha
  na galezi 0.34.x - jedyny oficjalny fix to upgrade do 0.35.0+. ROZWIAZANIE:
  zostajemy na sharp@0.34.5 (dziala stabilnie), dodano sharp.block({ operation:
  ["VipsForeignLoadNsgif", "VipsForeignLoadTiff", "VipsForeignLoadVips"] }) w
  otomoto-photos-actions.ts - blokuje dekodery formatow (GIF/TIFF/VIPS) ktorych
  i tak nie uzywamy (obrabiamy tylko JPEG z OtoMoto), co eliminuje wektor ataku
  bez zmiany wersji i bez ryzyka zlamania importu zdjec. NIE probowac ponownie
  upgrade'u sharp bez sprawdzenia najpierw statusu issue #4567.
- Walidacja serwerowa formularza kontaktowego: nowy plik lib/kontakt/validate.ts
  (walidacja imienia, telefonu PL, email, formatu NIP, dlugosci wiadomosci max 2000
  znakow). Zwraca tez ktore pole zawiodlo (field), formularz podswietla je na czerwono.
  ZMIANA 01.09 (decyzja biznesowa Piotra): USUNIETA suma kontrolna NIP (sprawdzala
  matematyczna poprawnosc, blokowala realne leady przy drobnych pomylkach - Piotr
  wolal zdobyc leada niz miec 100% poprawny NIP). Teraz tylko format (dokladnie 10
  cyfr). NIP jest WYMAGANY (nie opcjonalny) gdy formularz przyszedl z konkretnego
  ogloszenia (nipRequired = Boolean(slug) - liczone z hidden pola "slug" w formularzu),
  a OPCJONALNY w formularzu ogolnym (np. z przycisku "Zamow bezplatna kalkulacje" w
  Navbarze, bez kontekstu konkretnego pojazdu). Logika w 3 miejscach: lib/kontakt/
  validate.ts (walidacja), app/kontakt/actions.ts (oblicza nipRequired z slug),
  app/kontakt/KontaktForm.tsx (etykieta "NIP *" vs "NIP (opcjonalnie)" + atrybut
  required na inpucie, zaleznie od nipRequired).
- Rate-limit po IP: nowa kolumna contact_requests.ip_address (+ indeks
  ip_address+created_at), max 3 zgloszenia / 10 minut z jednego IP. IP odczytywane
  z naglowka x-forwarded-for (dziala na Vercel).
- Double opt-in dla Resend: ZAIMPLEMENTOWANY, a nastepnie SWIADOMIE WYCOFANY tego
  samego dnia (decyzja biznesowa Piotra) - token+mail potwierdzajacy tworzyl zbyt
  duze tarcie (klient musial klikac zgode dwa razy - raz checkbox, raz link w mailu).
  ZAMIAST TEGO: zostaje pojedyncza zgoda (checkbox -> od razu resend.contacts.create),
  a wypisanie sie z listy obslugiwane przez wbudowany w Resend Broadcasts link
  "unsubscribed" (automatycznie ustawia unsubscribed=true po kliknieciu przez
  odbiorce, nie wymaga wlasnego kodu). NIE wracac do pomyslu double opt-in bez
  ponownej rozmowy z Piotrem - to swiadoma, przemyslana decyzja, nie zapomniany TODO.
- Odkryto NIEUDOKUMENTOWANY plik lib/supabase/service.ts (createServiceClient(),
  klient z pelnym dostepem pomijajacym RLS) i zmienna SUPABASE_SERVICE_ROLE_KEY w
  Vercel (dodane 26.08, prawdopodobnie do cron joba OtoMoto) - NIE bylo o tym
  wzmianki w PROJEKT.md. Doszly do glosu przy probie double opt-in. Klucz sluzy
  wylacznie do kodu server-side bez sesji uzytkownika, NIGDY nie importowac w
  komponentach klienckich.
- UX formularza kontaktowego: 3 poprawki naraz -
  1) Pola formularza NIE czysciy sie juz po bledzie walidacji (przejscie z
     niekontrolowanych inputow na useState per pole)
  2) Pole z bledem podswietla sie na czerwono (borderStyle() w KontaktForm.tsx
     na podstawie field zwroconego z walidacji)
  3) NAPRAWIONY subtelny bug Reacta 19: <form action={...}> automatycznie
     resetuje formularz na poziomie przegladarki po kazdym submicie (nawet przy
     bledzie), co czasem "gubilo" stan checkboxa mimo ze byl kontrolowany -
     React nie odswiezal go z powrotem bo prop "checked" nie zmienil sie miedzy
     renderami mimo ze DOM zostal zresetowany pod spodem. Naprawa: zamieniono
     <form action={handleSubmit}> na <form onSubmit={onFormSubmit}> z recznym
     budowaniem FormData (new FormData(e.currentTarget)) - to omija automatyczny
     reset Reacta calkowicie.

ZROBIONE teraz (31.08):
- Weryfikacja RLS w Supabase - rowsecurity=true na wszystkich tabelach, test w
  incognito potwierdza brak publicznego dostepu do danych klientow (szczegoly w
  sekcji "RLS policies" wyzej)
- Honeypot w formularzu kontaktowym - ukryte pole "website" (poza ekranem, aria-hidden,
  tabIndex=-1), jesli wypelnione (bot) - submitContactForm cicho zwraca sukces bez
  zapisu do bazy/Resend/maila. Pierwsza linia obrony przed prostymi botami spamowymi

NAPRAWIONY (01.09): podwojne kilkniecie "Wyslij zapytanie" moglo wyslac formularz
dwa razy (brak natychmiastowej blokady przycisku). Naprawa: isSubmittingRef (useRef)
w KontaktForm.tsx - synchroniczna blokada w handleSubmit ustawiana natychmiast,
niezaleznie od re-renderu (setStatus jest asynchroniczny, wiec disabled na przycisku
samo w sobie nie wystarczalo). Wdrozone i wypchniete na produkcje.

### Zgoda marketingowa - integracja z Resend (30.08, ZROBIONE)
Kontakty z marketing_consent=true sa TERAZ automatycznie dodawane do dedykowanego
segmentu w Resend, zeby Piotr mogl wysylac zbiorowe maile (np. zyczenia) przez
Resend Broadcasts bez budowania wlasnego systemu mailingowego.

- Segment Resend: "Fidens - Zgoda marketingowa", ID: 36608761-95f3-431e-bb2c-000684e745b4
- Kod: app/kontakt/actions.ts, blok "if (marketingConsent && email)" PRZED wysylka
  maila powiadomienia - wywoluje resend.contacts.create({ email, firstName, lastName,
  unsubscribed: false, audienceId: "..." }). Imie/nazwisko dzielone z pola "name" po
  pierwszej spacji (dla placeholderow {{{FIRST_NAME}}} w przyszlych broadcastach)
- Blad zlapany przez try/catch, loguje do konsoli serwera, NIE blokuje zapisu
  glownego zapytania do bazy ani maila powiadomienia jesli Resend zawiedzie
- WAZNE: RESEND_API_KEY zostal wymieniony na klucz z uprawnieniem "Full access"
  (poprzedni mial tylko "Sending access" i nie mogl zarzadzac kontaktami/segmentami -
  blad 401 "restricted_api_key" w logach). Zaktualizowany w .env.local ORAZ w
  Vercel Environment Variables (Production) - PRZY ROTACJI KLUCZA pamietac o OBU
  miejscach + redeploy na Vercelu
- Panel /admin/zapytania: zielony badge "Zgoda marketingowa" obok imienia, widoczny
  tylko gdy marketing_consent === true (typ ContactRequest zaktualizowany o to pole)
- Wysylka properly do WSZYSTKICH: Resend Broadcasts nie ma opcji "wszyscy kontakci",
  wymaga segmentu - dlatego segment "Fidens - Zgoda marketingowa" jest wlasnie tym
  celem (nie mylic z istniejacym segmentem "General" o nieznanym Piotrowi przeznaczeniu)
- TODO: sekcja o zgodzie marketingowej w /polityka (opis ze dane trafiaja tez do
  systemu mailingowego Resend)

### NOWE kategorie produktowe (ustalone biznesowo, JESZCZE NIE zakodowane)
- Rozszerzyc vehicle_type o "dostawcze" i "naczepy"
- "Maszyny przemyslowe" (Gantech) - osobna zakladka, mala skala
- "Import" (nazwa do ustalenia) - portfolio, 250-300k+ PLN, indywidualne wyceny
- Fotowoltaika/pompy ciepla/magazyny energii - NIE ROBIMY (odrzucone)

## Strony statyczne

### /o-nas, /leasing
Zrobione. /leasing usunieta z Navbara, zostaje tylko w stopce (SEO).

### /pawilony
Zrobione (5 realizacji). Patrz sekcja "Decyzje produktowe" wyzej.

### /regulamin, /polityka
Zrobione (szkic). NIE zweryfikowane prawniczo. Placeholdery danych spolki (zolte tlo):
[NAZWA SPOLKI], [MIASTO], [ADRES], [NIP], [REGON], [KRS], [DATA].
PRZED PUBLIKACJA: dane spolki, konsultacja prawnicza, sekcja o zgodzie marketingowej.

## Import z OtoMoto - szczegoly

### Jak dziala
extractJsonObject (marker + brace-matching) wyciaga: widget.props.advert (podstawowe dane)
i fullAdvert.details (WSZYSTKIE pola techniczne, niezalezne od CEPIK - glowne zrodlo).
cepikWidget jako fallback (czesto niedostepny).

### Struktura plikow (WAZNE - dwa osobne pliki!)
- otomoto-actions.ts - TYLKO importOtomotoListing, bez sharp, LEKKI
- otomoto-photos-actions.ts - TYLKO importOtomotoPhotos, z sharp, CIEZKI
- POWOD (incydent 29.08): oba w jednym pliku z sharp na gorze psuly WSZYSTKO (nawet import
  danych tekstowych) gdy sharp nie mogl zaladowac natywnej biblioteki na Vercel
  (ERR_DLOPEN_FAILED: libvips-cpp.so). Rozdzielenie naprawilo import danych natychmiast.
- next.config.ts ma serverExternalPackages: ["sharp"] (dobra praktyka, ale sama NIE wystarczyla)
- nowe/layout.tsx i [id]/layout.tsx maja maxDuration=30 (Server Component wrapper, bo
  page.tsx sa "use client" i nie moga eksportowac route segment config)
- WNIOSEK: ciezkie/natywne zaleznosci (sharp) NIE powinny byc w tym samym module co lekkie
  funkcje wywolywane w innych kontekstach - nawet nieuzywany import wplywa na caly modul

### Blad sharp w Server Action importu ZDJEC (30.08) - NAPRAWIONY
Po naprawie z 29.08 (rozdzielenie plikow) import DANYCH tekstowych dzialal, ale import
ZDJEC (otomoto-photos-actions.ts, ktory bezposrednio importuje "sharp") nigdy nie zostal
przetestowany na produkcji i failowal identycznym bledem ERR_DLOPEN_FAILED:
libvips-cpp.so - mimo serverExternalPackages: ["sharp"] w next.config.ts.
Redeploy bez cache NIE pomogl - to nie byl problem cache'u.

PRZYCZYNA: znany, potwierdzony bug w sharp 0.35.x uzywanym w Server Actions pod
Turbopackiem (domyslny bundler w Next.js 16, rowniez dla next build, nie tylko dev) na
Vercelu. Zgloszenie: github.com/lovell/sharp/issues/4567. Build przechodzi bez bledu,
funkcja failuje dopiero PRZY WYKONANIU.

NAPRAWA: downgrade sharp z ^0.35.4 do 0.34.5 (dokladnie ta wersja, ktorej i tak juz
uzywa wewnetrznie sam Next.js dla next/image - widac to w package-lock.json).
npm install sharp@0.34.5 --save-exact
Zero zmian w kodzie, dziala od razu po downgrade + rebuild.

## Kalkulator leasingu (pojazdy) - wzor
Klasyczna annuita z balonem: kapital = cena - wplata; PV = kapital - wykup/(1+r)^n;
rata = PV*r/(1-(1+r)^(-n)). APR = APR_MIN + score*(APR_MAX-APR_MIN), score ze srednich
wplata/okres/(wykup jesli hasWykup). Rata "od X zl" na kartach: calculateShowcaseRate()
(wariant B: wplata 20%, okres 60, wykup MAX).

## Stan prac

### Zrobione
- [x] Baza, klucze, klienty, typy TS, katalog marek/modeli, wyszukiwarka
- [x] Strona glowna, /ogloszenia z filtrami, strona pojedynczego ogloszenia, karuzela+lightbox
- [x] LeasingCalculator z wyborem finansowania, formularz kontaktowy + Resend
- [x] /o-nas, /leasing, /regulamin, /polityka (dwie ostatnie - szkic)
- [x] Panel admina, import z OtoMoto (niezawodny), synchronizacja Cron
- [x] Navbar: Ogloszenia + Pawilony w menu, Leasing w stopce, sticky
- [x] Formatowanie opisu (Markdown), dynamiczna rata "od X zl"
- [x] Cursor pointer wszedzie (kalkulatory, formularz, CALY panel admina)
- [x] Zgoda marketingowa (checkbox + baza, TODO: badge admin + Polityka)
- [x] **Naprawa bledu sharp/OtoMoto na Vercel** (rozdzielenie plikow, maxDuration,
  serverExternalPackages)
- [x] **Pawilony - pelna sekcja**: 5 realizacji, PawilonCalculator, naglowek strony,
  kafelek "Twoj wlasny projekt", design kart ze znaczkiem/ikonkami/plakietka ceny
- [x] **Hover efekty na kartach ogloszen** (zoom zdjecia + uniesienie karty) - /pawilony,
  /ogloszenia, strona glowna (Ogloszenie tygodnia + Najnowsze oferty)
- [x] **Testy regresyjne Playwright - kompletny setup + WSZYSTKIE testy przechodza**
  (72 testy, 67 aktywnych + 5 skip celowych, 0 failed). Szczegoly w sekcji nizej.
- [x] **Integracja zgody marketingowej z Resend** - automatyczny zapis kontaktow do segmentu, badge w panelu admina (30.08)
- [x] Wgrane na Vercel -> fidens.pl

### Do zrobienia (priorytety)

1. **/pawilony - GOTOWE (14.11):** wszystkie 5 realizacji ma realne dane, zdjecia i ceny,
   zadnych zoltych placeholderow. Zakladka gotowa do promowania. Ceny brutto: domek
   35m2 158 000, dom 40m2 147 000, pawilon modulowy 24m2 83 000, pawilon gastronomiczny
   18m2 42 000, domek modulowy 42m2 173 000 zl. Kazda strona ma krotkie listy
   "Wyposazenie" i "Sprawdza sie jako" + adnotacje "pelna specyfikacja po kontakcie".
   W "Dane obiektu" jest wiersz "Material: plyta wielowarstwowa". Domek 42m2: z nazwy
   zniknela "elewacja palisandrowa" (slug w URL bez zmian). Pawilon "biurowy" 24m2 to
   teraz "Pawilon modulowy" (slug bez zmian). Karty na liscie /pawilony maja rowne ceny
   (flex flex-col + mt-auto) i opcjonalne pole "pozycja" (object-position miniatury,
   uzyte dla domku 42m2: "20% 50%").
   Foldery public/pawilony/* BYLY PUSTE przed ta praca (nie "uszkodzone"). Zdjecia
   PNG/JPEG konwertowane do JPG przez sharp (max 1920 px, jakosc 82) - skrypt
   node z $env:TEMP, numeracja 1.jpg..N.jpg, liczba zdjec w karuzeli = liczba plikow.
2. **Dokonczenie zgody marketingowej** - badge w /admin/zapytania JUZ ZROBIONY (30.08),
   zostaje TYLKO sekcja w Polityce Prywatnosci. Zgoda jest POJEDYNCZA (nie double
   opt-in - swiadoma decyzja 01.09, patrz sekcja "Audyt bezpieczenstwa")

3. **Rozszerzenie kategorii pojazdow** - dostawcze, naczepy w vehicle_type

4. **Nowa architektura: Maszyny przemyslowe (Gantech), Import** - osobna sesja projektowa

5. **Regulamin i polityka prywatnosci** - dane spolki z o.o., konsultacja prawnicza

6. **SEO i optymalizacja** - ZROBIONE 01.09: eager loading zdjec karuzeli (bylo juz
   zaimplementowane przez prop priority={current === 0} w Carousel.tsx - lepszy
   odpowiednik loading="eager" dla next/image), app/robots.ts (blokuje /admin i /api),
   app/sitemap.ts (dynamiczny - wszystkie strony statyczne + pawilony + aktywne
   ogloszenia z bazy), JSON-LD (schema.org Vehicle) na stronie ogloszenia z cena/
   marka/przebieg/paliwo - zweryfikowane na produkcji, wszystko dziala poprawnie.
   ZOSTAJE: kalibracja kalkulatora, favicon (jest juz zrobiony wczesniej), meta tagi
   (juz sa w generateMetadata), FAQ/Blog (nieustalone, niski priorytet)

7. **Docelowo: mailing/newsletter** do osob z marketing_consent=true przez Resend

8. **Playwright w konwencji "przed pushem"** - rozwazyc czy npx playwright test ma byc
   obowiazkowym krokiem przed kazdym push, czy uruchamiane osobno co jakis czas
   (trwa ok. 1-1.5 min, dluzej niz sam npm run build)

## Konwencje pracy
- Komendy w PowerShell z Out-File -Encoding utf8, test na localhost:3000 przed pushem
- git add . && git commit -m "opis" && git push -> Vercel auto-rebuild
- **PRZED KAZDYM PUSHEM:** npm run build lokalnie
- **PO POTWIERDZENIU ZE COS DZIALA LOKALNIE:** od razu zrobic git add+commit+push,
  ZANIM zacznie sie testowanie na produkcji - inaczej latwo przetestowac fidens.pl
  na starym kodzie i pomyslec ze naprawa nie zadziala (incydent 30.08: zmiany w
  kontakt/actions.ts i admin/zapytania/page.tsx dzialaly lokalnie ale nie byly
  wypchniete, testy na fidens.pl mylnie sugerowaly ze integracja z Resend nie dziala)
- **PRZED ZALOZENIEM CZEGOS O STANIE PROJEKTU:** sprawdzic w kodzie, nie zgadywac
- **Zmiany schematu bazy Supabase RECZNIE przez SQL Editor**, PO KAZDEJ takiej zmianie
  zaktualizowac lib/supabase/types.ts (inaczej blad "Type X is not assignable to type never")
- **Podmiana tekstu ($content.Replace) czesto zawodzi** przez niewidoczne roznice w bialych
  znakach - przejsc na metode po numerach linii, ZAWSZE wypisac fragment przed edycja,
  ZAWSZE zweryfikowac SZERSZY kontekst po edycji (latwo przypadkiem usunac/zostawic
  osierocona linie otwierajaca/zamykajaca np. {tablica.map(() => ( ... )) })
- **[regex]::Escape() + reczne "odwracanie" escapowania na calym $content jest NIEBEZPIECZNE**
  (incydent 30.08: probem uzycia -replace '\\(.)','$1' na calym pliku zamiast tylko na nowym
  fragmencie usunal pojedyncze backslashe WSZEDZIE w dokumencie, w tym w sciezkach
  C:\Users\pziol\fidens) - przy wiekszych podmianach zawsze pelny rewrite pliku metoda
  WriteAllText z heredoc, NIGDY regex operujacy na calej tresci pliku
- **Server Components NIE MOGA miec event handlerow** w JSX - czysty CSS/Tailwind zamiast
- **position: sticky dziala jako kontekst pozycjonowania** jak position:relative
- **cursor-pointer NIE jest domyslny na <button>** w tym projekcie - dopisywac explicite
- **Ciezkie/natywne zaleznosci (sharp) izolowac w osobnych plikach** od lekkich funkcji
- **Hover efekty na kartach - wzorzec ustalony:** className="group ... transition-all
  duration-300 hover:-translate-y-1 hover:shadow-lg" na linku/karcie, a na obrazku
  wewnatrz "transition-transform duration-500 group-hover:scale-110"

- **Skrypty wstawiajace POJEDYNCZE linie z polskimi literami potrafia zgubic znaki** (incydent 14.11: "ł" wypadlo z
  "Material", "plyta" i z ceny "zl" na liscie - bledy trafily na produkcje). ZASADA: nowe strony pisac CALYM plikiem
  (here-string + WriteAllText), a po zapisie sprawdzac litery przez [char]0x142 (ł), 0x119 (ę), 0x17C (ż),
  0x144 (ń) + Contains(), zamiast wpisywac polskie litery w komendzie. Przy wzorcach szukajacych zgubionych liter
  uzywac \bpyta\b (inaczej lapie "Zapytaj").
- **Zdjecia do galerii**: konwersja PNG/JPEG -> JPG przez sharp z node (require z node_modules projektu), bo
  oryginalne PNG mialy 2-3 MB. Kod karuzeli oczekuje .jpg, numeracja 1..N.

## Znane problemy/uwagi
- Hydration warning od Bitdefendera (bis_register, bis_skin_checked) - NIE jest bledem kodu
- PowerShell + polskie znaki: nie dziala we FLAGACH, ale tresc plikow (-Encoding utf8) OK
- Foldery z nawiasami ([slug], [id]): uzywac -LiteralPath wszedzie (zwykly Get-Content
  interpretuje [id] jako wzorzec wildcard i rzuca blad "parameter cannot be found")
- Dev serwer/build z bledami cache: taskkill /IM node.exe /F, Remove-Item -Recurse -Force .next,
  npm run dev, twardy refresh (Ctrl+Shift+R)
- Klasy Tailwinda w nawiasach kwadratowych czasem sypia sie w Next 16.2.4
- URL bez polskich znakow - ostroznie przy Ctrl+H w VS Code
- Stopka duplikowana per-strona (nie komponent) - do rozwazenia: wspolny Footer.tsx
- Niektore pliki mialy zepsute kodowanie UTF-8 (naprawione) - jesli znowu, nadpisac cala
  zawartosc na nowo, nie punktowe podmiany
- Zdjecia pawilonow: ROZWIAZANE 14.11 (patrz "Do zrobienia" pkt 1) - foldery byly puste, nie uszkodzone.
- **NAPRAWIONY (01.09):** dane pojazdu (z "Zapytaj o ten pojazd") zostawaly widoczne
  w bannerze na /kontakt nawet po przejsciu na czysty /kontakt (np. przez przycisk
  "Zamow bezplatna kalkulacje" w Navbarze). PRZYCZYNA: te linki uzywaly Next.js
  <Link>, ktory robi "miekka" nawigacje (client-side) - Next.js Router Cache czasem
  nie odswieza poprawnie stanu strony gdy zmieniaja sie tylko query params na tej
  samej sciezce. NAPRAWA: zamieniono <Link href="/kontakt"> na zwykle <a href="/kontakt">
  we wszystkich 4 miejscach w Navbar.tsx (desktop CTA, desktop link "Kontakt", mobile
  drawer link, mobile drawer CTA) - wymusza pelne przeladowanie strony, gwarantujac
  swiezy stan. WZORZEC: linki ktore CELOWO maja zerowac kontekst (jak ten) powinny
  uzywac <a>, nie <Link> - podobnie jak juz bylo zrobione w PawilonCalculator.tsx.
- **INCYDENT 01.09:** przy recznej edycji .env.local w Notatniku (dodawanie
  SUPABASE_SERVICE_ROLE_KEY) przypadkiem nadpisano wartosc NEXT_PUBLIC_SUPABASE_ANON_KEY
  kluczem sb_secret_... zamiast sb_publishable_..., co spowodowalo blad w przegladarce
  "Forbidden use of secret API key in browser" przy zapisie ogloszenia w panelu admina.
  Naprawione poprawnym wklejeniem klucza publishable z Supabase (Settings -> API Keys).
  LEKCJA: przy edycji .env.local w Notatniku ZAWSZE sprawdzic KTORA linia sie edytuje
  (klucze sb_publishable_ i sb_secret_ latwo pomylic, oba dlugie i losowe) - dobra
  praktyka: uzyc Ctrl+F w Notatniku zeby najpierw namierzyc dokladna linie zamiast
  edytowac "na oko" po przewinieciu.

## Testy regresyjne (Playwright) - stan na dzisiaj (30.08)

### WSZYSTKIE TESTY PRZECHODZA
72 testy razem, 2 projekty (chromium-desktop + mobile-chrome): 67 aktywnych (passed),
5 skip celowych (testy oznaczone jako desktop-only lub mobile-only poprawnie pomijaja
sie na drugim projekcie), 0 failed.

### Setup (zrobiony)
- @playwright/test zainstalowany (npm install -D), przegladarki pobrane (npx playwright install)
- playwright.config.ts (w katalogu glownym) - testDir ./tests, projekty: chromium-desktop
  + mobile-chrome (Pixel 5), auto-start npm run dev jesli nie dziala
  (reuseExistingServer: true)
- .env.test (POZA GITEM) - ADMIN_EMAIL, ADMIN_PASSWORD, BASE_URL. Wczytywane w
  playwright.config.ts przez process.loadEnvFile(".env.test")
- tests/helpers.ts - funkcja loginAsAdmin() do wielokrotnego uzytku

### Pliki testowe (10 plikow, pokrycie calej strony modul po module)
navbar.spec.ts, homepage.spec.ts, ogloszenia-list.spec.ts, ogloszenie-detail.spec.ts,
kontakt.spec.ts, admin-login.spec.ts, admin-crud.spec.ts, pawilony.spec.ts, static-pages.spec.ts

### Uruchamianie
npx playwright test  (jedna komenda, odpala wszystko na desktop + mobile, generuje raport
HTML na localhost:9323, trwa ok. 1-1.5 min)

### WAZNE decyzje dot. danych testowych (ustalone z klientem)
- Test admin-crud.spec.ts tworzy testowe ogloszenie ("PLAYWRIGHT TEST ...") i SAM je kasuje
  w tym samym tescie
- Test kontakt.spec.ts faktycznie WYSYLA formularz -> PRAWDZIWY MAIL przez Resend za kazdym
  uruchomieniem (klient zaakceptowal to swiadomie) + loguje sie do admina i kasuje testowe
  zapytanie z /admin/zapytania po tescie (samo wyslanie maila nie da sie cofnac, ale wpis
  w bazie contact_requests jest sprzatany)

### Pierwsze uruchomienie (29.08) - wynik: 45 passed / 27 failed
Wiekszosc porazek (24 z 27) to bledy W SAMYCH TESTACH, nie na stronie - selektory
lapiace 2 elementy naraz, brak rozdzielenia desktop/mobile, wyszukiwarka na mobile
ukryta pod lupa. Szczegoly napraw ponizej.

### ZNALEZIONY REALNY BUG (nie blad testu!) - NAPRAWIONY (29.08)
Wyszukiwarka w Navbarze byla wycentrowana przez position:absolute (left-1/2 -translate-x-1/2),
co IGNOROWALO ile miejsca zajmuje menu obok. Po dodaniu "Pawilony" do menu, przy typowej
szerokosci ekranu laptopa (~1280px) wyszukiwarka FIZYCZNIE NACHODZILA na linki "Ogloszenia"
i "Pawilony" - realny problem UX, ktory playwright wylapal jako "element intercepts pointer
events" przy probie kliknieca. NAPRAWIONE: zamieniono absolute positioning na flex layout
(search w div z flex-1 + wrapper max-w-md).

### Sesja naprawcza selektorow (30.08) - wynik koncowy: 0 failed
**navbar.spec.ts:**
- Scope do page.locator("nav").first() we wszystkich testach desktopowych - omija
  duplikat linku "Poznaj Fidens" w stopce strony glownej
- test.skip(testInfo.project.name !== "chromium-desktop"/"mobile-chrome", ...) na
  testach oznaczonych jako desktop-/mobile-only
- Test menu mobilnego scope'owany przez getByRole("dialog", { name: "Menu" }) - drawer
  ma jawnie role="dialog" + aria-label="Menu", jednoznacznie odroznia linki w drawerze
  od reszty strony

**ogloszenie-detail.spec.ts i pawilony.spec.ts:**
- Breadcrumb "Ogloszenia"/"Pawilony" na stronach szczegolowych duplikowal identyczny
  link w Navbarze -> scope przez page.locator("div.text-sm", { hasText: "Strona glowna" })
- pawilony.spec.ts: getByText("24")/("72") bez exact:true ryzykownie dopasowywal
  podciagi wiekszych liczb (np. "2400") -> dodano { exact: true }

**ogloszenia-list.spec.ts:**
- Pole wyszukiwania na mobile nie istnieje w DOM dopoki nie klikniesz ikony lupy
  (aria-label="Wyszukiwarka") -> dodano warunkowy klik dla testInfo.project.name
  === "mobile-chrome"
- Po otwarciu w DOM sa DWA inputy z tym samym placeholderem (desktopowy ukryty przez
  hidden lg:flex, ale nadal obecny w drzewie) -> selektor zawezony przez
  input[placeholder="..."]:visible

**admin-login.spec.ts + admin-crud.spec.ts + kontakt.spec.ts (12 falszywych bledow
na raz) - REALNY BUG W DANYCH TESTOWYCH, nie w kodzie:**
.env.test mial bledny ADMIN_EMAIL (literowka "twoj-" sklejona z prawdziwym adresem
z szablonu przy tworzeniu pliku, np. "twoj-imie.nazwisko@gmail.com" zamiast czystego
adresu) - Supabase Auth odrzucal login, strona logowania pokazywala "Nieprawidlowy
email lub haslo", loginAsAdmin() w helpers.ts wpadal w timeout na waitForURL.
Dotyczylo to WSZYSTKICH testow zaleznych od loginAsAdmin (bo kontakt.spec.ts tez
loguje sie do admina, zeby posprzatac testowe zapytanie). Naprawione recznym
poprawieniem maila w VS Code, zweryfikowano brak BOM po zapisie (odczyt pierwszych
3 bajtow pliku).

**admin-crud.spec.ts - dodatkowe poprawki po naprawie logowania:**
- Test nie wypelnial wymaganego pola "Cena (PLN) *" (atrybut required w formularzu) ->
  natywna walidacja HTML5 blokowala wyslanie formularza, submit nigdy sie nie odpalal ->
  dodano fillByLabel("Cena", "150000")
- Klik w tytul ogloszenia na liscie nie dzialal (tytul to zwykly tekst w <td>, nie link;
  link do edycji to osobna kolumna "Edytuj") -> zamieniono na klik w
  row.getByRole("link", { name: "Edytuj" }) gdzie row = page.locator("tr", { hasText })
- Przycisk potwierdzenia usuniecia w ConfirmDialog.tsx ma tekst dokladnie "Usun"
  (confirmLabel domyslny), NIE "Usun ogloszenie" jak przycisk wyzwalajacy. ConfirmDialog
  renderuje sie w JSX PRZED przyciskiem wyzwalajacym, wiec w DOM .last() z regexem
  /usun|potwierdz|tak/i lapal z powrotem przycisk pod nakladka (overlay intercepts
  pointer events) -> zamieniono na getByRole("button", { name: "Usun", exact: true })

### Do zrobienia (kolejna sesja)
- Uzupelnic realne zdjecia dla dom-modulowy-40m2-10x4m (obecne pliki .jpg sa
  uszkodzone/puste - blad "isn't a valid image" w konsoli podczas testow, i tak
  trzeba to zrobic przed promowaniem /pawilony)
- Rozwazyc dodanie npx playwright test jako krok w konwencji "przed pushem"
  (albo uruchamiac osobno, co jakis czas - nie kazdorazowo, bo trwa ok. 1-1.5 min)

### Sesja 24-25.11 - opinie, polityka, kategorie pojazdow, badge fix

UWAGA: punkt "Do zrobienia" nizej o uszkodzonych zdjeciach dla dom-modulowy-40m2-10x4m
jest NIEAKTUALNY - zdjecia zostaly uzupelnione (realne, skonwertowane .jpg) w
poprzedniej sesji, strona ma kompletne dane (147 000 zl brutto, 5 zdjec).
Zakladka /pawilony jest w calosci gotowa (5/5 realizacji z realnymi danymi).

**1. Usuniete fikcyjne opinie klientow** (app/page.tsx) - sekcja "Opinie klientow"
(fikcyjne "Marek K.", "Tomasz W.", "Anna P.") skasowana calkowicie, bo brak jeszcze
realnych opinii. Plan na przyszlosc: po zalozeniu wizytowki Google i zebraniu opinii,
dodac sekcje wyswietlajaca realne opinie 5-gwiazdkowe z Google.

**2. Zgoda marketingowa w polityce prywatnosci** (app/polityka/page.tsx) - dodana
nowa sekcja SS8 Zgoda marketingowa (podstawa prawna, dobrowolnosc, sposob wycofania,
okres przechowywania danych), przenumerowano SS8 Bezpieczenstwo->SS9,
SS9 Zmiany Polityki->SS10.

**3. Restrukturyzacja kategorii pojazdow** - najwieksza zmiana tej sesji:
- Stare kategorie: osobowe / ciezarowe / maszyna
- Nowe kategorie: osobowe_dostawcze (osobowe + dostawcze do 3,5t, w tym Renault Master,
  Sprinter, Crafter, VW/Peugeot/Citroen/Fiat/Opel busy, MAN TGE) / ciezki_transport
  (ciagniki, ciezarowki pow. 3,5t, NOWE marki naczep: Wielton, Krone, Schmitz Cargobull,
  Kogel, Kassbohrer) / maszyna (bez zmian, nie dzielone na budowlane/przemyslowe)
- vehicle_type w Supabase to PRAWDZIWY ENUM Postgresa (nie text) - zmiana wymagala
  utworzenia nowego typu enum, migracji danych z jawnym mapowaniem (CASE ... USING),
  usuniecia starego typu i zmiany nazwy nowego z powrotem na "vehicle_type". W repo
  NIE MA folderu migrations/ ani plikow .sql - schema zmieniana recznie w Supabase
  SQL Editor, trzeba o tym pamietac przy kazdej zmianie schematu.
  W momencie migracji byly tylko 4 wiersze w listings (BMW, Porsche, Mercedes Sprinter,
  Caterpillar) - Sprinter byl jedynym "ciezarowe", poszedl do osobowe_dostawcze.
- Zmienione pliki: lib/supabase/types.ts, lib/vehicles/catalog.ts (pelny rewrite,
  rozdzielenie marek typu Sprinter/Crafter/Master z grupy ciezarowe na lekkie, MAN TGE
  tez przeniesiony do lekkich bo to lekki van a nie ciezarowka), SearchAutocomplete.tsx,
  app/admin/ogloszenia/nowe/page.tsx, app/admin/ogloszenia/[id]/page.tsx (dropdown +
  typ TS w obu).

**4. Alt teksty SEO - okazalo sie ze juz sa wszedzie** (auto.title / r.nazwa / alt w
Carousel.tsx), nie trzeba bylo nic dodawac. Jedyny pusty alt to miniatury w karuzeli
(Carousel.tsx:154, alt="") - to CELOWE, zgodne z WCAG (nawigacyjne duplikaty glownego
zdjecia, nie trzeba ich opisywac druga rae). Zdecydowano zostawic bez zmian.

**5. Bug: pasek Nowe/Promocja rozciagal sie na cala szerokosc kafelka** - skutek
uboczny wczesniejszej poprawki wyrownania cen (p-4 -> p-4 flex flex-col flex-1).
Dziecko z display:inline-block w kontenerze flex-col i tak rozciaga sie na cala
szerokosc (align-items: stretch domyslnie), bo flexbox ignoruje inline-block dla
layoutu. Naprawione dodaniem self-start do klasy badge'a w app/page.tsx i
app/ogloszenia/page.tsx. LEKCJA: kazda zmiana kontenera na flex/grid trzeba sprawdzic
pod katem WSZYSTKICH dzieci w tym kontenerze, nie tylko tego ktore mialo byc naprawione.

**6. Dociagniety zalegly fix**: app/ogloszenia/page.tsx mial niezacommitowana
od ~8 dni poprawke wyrownania cen (flex-col + mt-auto) - sprawdzono git diff,
zweryfikowano ze to dokladnie ta sama poprawka, zbudowano i zacommitowano.

### Do zrobienia (nastepna sesja / w toku)
- Wizytowka Google Business Profile - Piotr jeszcze jej nie ma, potrzebuje wsparcia
  przy zakladaniu (serwis uslugowy bez adresu publicznego, kategoria broker/leasing)
- Po zalozeniu wizytowki: mechanizm wyswietlania realnych opinii Google na stronie
  glownej (prawdopodobnie recznie aktualizowany plik na poczatek, zamiast platnego API)
- Numer telefonu firmowy - NIE moze byc prywatny numer komorkowy Piotra na stronie.
  Plan: druga karta SIM + przekierowanie polaczen (lub VoIP w przyszlosci), docelowo
  maks. 2 numery, na razie 1. WAZNE: zrobic stala konfiguracyjna (np.
  lib/config/contact.ts z PHONE_NUMBER/PHONE_HREF) uzywana w Navbar/stopce/kontakcie,
  zeby zmiana numeru w przyszlosci byla edycja jednej linijki a nie szukaniem po
  calym projekcie. NIE ZROBIONE JESZCZE - czeka na decyzje Piotra o konkretnym numerze.
- Social media / marketing (FB, TikTok, IG, YT Shorts) - co i kiedy publikowac z
  realizacji leasingowych, jakim softem sie wspomagac, jak prowadzic i czytac
  statystyki. To osobny, wiekszy temat, jeszcze nie zaczety - potrzebne od Piotra:
  jakie ma juz narzedzia analityczne, ile czasu/sprzetu tygodniowo moze na to poswiecic
- Dynamiczne promocje sezonowe na stronie (przyklad Piotra: Black Friday - "bak paliwa
  gratis" przy zakupie do konca miesiaca) - nie zaczete, czeka na konkretny pomysl


### Sesja 25-26.11 - kategorie ogloszen, maszyny przemyslowe, pawilony poza navbarem

**1. /ogloszenia = ekran wyboru kategorii** (app/ogloszenia/page.tsx, przepisany):
- Bez parametrow: 5 kafelkow (ikony SVG, robocze - docelowo grafiki): osobowe_dostawcze,
  ciezki_transport, maszyna (UI: "Maszyny budowlane"), maszyna_przemyslowa, Pawilony (-> /pawilony).
  Brak "Wszystkie" i brak licznikow ofert (swiadoma decyzja klienta). Ekran nie odpytuje bazy.
- /ogloszenia?kategoria=<klucz>: lista jednej kategorii + pasek pigul do przelaczania + link
  "Kategorie". Nieznana wartosc kategoria wraca do ekranu wyboru.
- ?marka=, ?model=, ?q= nadal przeszukuja cala oferte; kategoria moze je zawezac.
- SEO: osobny title/description/canonical dla kazdej kategorii.
- Teksty: maszyny -> "Zapytaj o oferte" / "sprzet"; auta i transport -> "Zapytaj o ten pojazd".

**2. Nowa kategoria maszyna_przemyslowa** (nowe obrabiarki CNC, strugarki, maszyny do obrobki
drewna): wartosc dodana do enuma vehicle_type w Supabase SQL Editor (ALTER TYPE ... ADD VALUE
IF NOT EXISTS). Wartosc "maszyna" ZOSTALA (UI: "Maszyny budowlane" - koparki, ladowarki).
Bez katalogu marek/modeli dla przemyslowych (marka/model wpisywane recznie; wyszukiwanie
pelnotekstowe po q). Zmienione: types.ts, catalog.ts (typ VehicleCategory), oba formularze
admina, SearchAutocomplete (etykieta "Maszyna budowlana").
- Admin: dla maszyn przemyslowych ukryte pola: przebieg km, paliwo, skrzynia, pojemnosc;
  przy zapisie te pola sa zerowane (isIndustrial). Zostaja motogodziny, moc, kolor, kraj.

**3. Strona oferty ([slug]/page.tsx):** dodane Motogodziny w tabeli parametrow (wczesniej
mileage_hours nie bylo nigdzie wyswietlane), dla maszyn JSON-LD @type Product (nie Vehicle),
naglowek "Dane maszyny", przycisk w kalkulatorze "Zapytaj o oferte" (prop ctaLabel).

**4. Pawilony usuniete z navbara** (desktop i menu mobilne) - dostepne jako kafelek na
/ogloszenia; /pawilony bez zmian.

**5. Testy:** przepisany ogloszenia-list.spec.ts (ekran kategorii + lista kategorii),
ogloszenie-detail.spec.ts (pierwsza oferta szukana po kategoriach, naglowek "Dane pojazdu" lub
"Dane maszyny"), navbar.spec.ts (Pawilony ma NIE byc w pasku).

**Uwagi:** schema bazy zmieniana recznie w SQL Editor (brak migracji w repo). npm run lint
zglasza starsze bledy w plikach nie ruszanych w tej sesji (React 19 set-state-in-effect,
scraper.ts: any) - do osobnego sprzatania; build ich nie sprawdza.
## Sesja 26.11 - hero na stronie glownej

- Hero (app/components/HeroSearch.tsx): obraz w tle przesuwa sie w bok (autoplay 8 s, przeciaganie myszka i palcem, kropki, strzalki na xl). Tekst i przycisk stoja w miejscu, zmieniaja sie plynnie.
- Slajdy edytuje sie w jednym pliku: lib/config/hero-slides.ts (enabled, endDate, tytul, link). Tla: public/hero/*.jpg (promo, odreki, maszyny, pawilony) - do wygenerowania.
- Wyszukiwarka tylko dla osobowych i dostawczych (bez zakladek), link "wszystkie kategorie" -> /ogloszenia.
- Suwak raty + suwak wplaty wlasnej (0-200 000 zl). Rata liczona przy wybranej wplacie: lib/leasing/calculator.ts -> calculateRateWithDownPayment (wplata max 45% ceny).
- /ogloszenia przyjmuje parametry rata_max i wplata (filtr i rata na kartach przy tej wplacie).
- Navbar: zloty przycisk "Wszystkie ogloszenia".
- Testy: tests/homepage.spec.ts (nowy), tests/navbar.spec.ts (zaktualizowany).
- DO ZROBIENIA: wygenerowac 4 zdjecia hero, uzupelnic warunki promocji w slajdzie 1 (albo enabled:false), slajd z opiniami (po zalozeniu wizytowki Google), telefon w lib/config/contact.ts.
## Sesja 28-29.11 - FAQ, banery kategorii, nawigacja, wyszukiwarka, mail z cena

Zrobione: /pomoc + FAQ na stronie glownej (lib/content/faq.ts), banery kategorii na /ogloszenia, przelacznik kategorii na /pawilony, nowy pasek nawigacji (bialy przycisk "Wszystkie ogloszenia" + zloty CTA), wlasna lista rozwijana marki/modelu w hero (HeroSelect.tsx), ladne nazwy marek/modeli (lib/vehicles/format.ts: formatBrand, formatModel, baseModel), mail z zapytaniem zawiera tytul, link i cene brutto/netto (takze dla pawilonow: lib/pawilony/catalog.ts jest jednym zrodlem cen pawilonow). Marka/model w adminie zapisuja sie juz w ladnej formie.

### Zrobione dodatkowo (29.11 wieczor) - do sprawdzenia w przegladarce / po buildzie
- Nazwy modeli jak na Otomoto: lib/vehicles/format.ts -> modelGroup (BMW Seria 3/5, Mercedes Klasa A/C, CLA/GLC..., A6 zamiast A6 Allroad); grupowanie w hero i filtr listy ogloszen po grupie (filtr w JS po pobraniu, bo grupa != surowa nazwa w bazie). Katalog (lib/vehicles/catalog.ts) ma teraz nazwy "Seria 3"/"Klasa C" i marke "Mercedes-Benz".
- Hero: lista marki/modelu zna nazwy ze slownika (osobowe_dostawcze); pozycje bez ofert sa szare z dopiskiem "na zamowienie".
- /ogloszenia bez wynikow: komunikat "mozemy sprowadzic" + sekcja "Zobacz inne dostepne oferty" (ta sama marka -> ta sama kategoria -> reszta, max 6). Zapytanie niesie nazwe szukanego pojazdu; mail ma linie "Szukany pojazd (brak w ofercie): ...".
- Admin: marka/model zapisuja sie w ladnej formie (formatBrand/formatModel); ImageUploader: zaznaczanie zdjec (klik, Shift+klik = zakres), "Usun zaznaczone" bez dodatkowego pytania, po usunieciu okladki pierwsze pozostale zdjecie staje sie okladka.
- Zdjecia dodawane recznie: uploader sam zmniejsza do 1600 px / ok. 0,4 MB; format JPG najlepszy; HEIC z iPhone'a moze nie przejsc (zmienic na JPG).

### Wiek ogloszen w panelu admina (8.12.2026)
- Kolumna "W ofercie" (dni): kolor zielony / od 25 dni pomaranczowy / od 30 czerwony. Reczne ogloszenia licza od ostatniego potwierdzenia (kolumna listings.last_confirmed_at, SQL: `alter table listings add column if not exists last_confirmed_at timestamptz;` - wykonane w Supabase), z OtoMoto od dodania.
- Przycisk "Potwierdz" (app/admin/ogloszenia/confirm-actions.ts) zeruje licznik; zakladki kategorii z licznikami i sortowanie (najnowsze, najdluzej w ofercie, cena, nazwa) w app/admin/ogloszenia/page.tsx.
- Tygodniowy mail zbiorczy (Vercel Cron, poniedzialek 06:00 UTC, /api/cron/listing-reminders, vercel.json): reczne aktywne ogloszenia wiszace 30+ dni bez potwierdzenia, z linkami do edycji i do /admin/ogloszenia. Nic nie wygasa automatycznie. Ogloszenia z OtoMoto pomijane (sync sam je wylacza). Prog: REMINDER_DAYS w route.ts.

### Sesja 8.12.2026 (wieczor) - karty, filtry, wyglad /ogloszenia (zrobione, build + 98 testow OK, wypchniete)
- Karty ofert (strona glowna "Najnowsze oferty" + /ogloszenia): linia parametrow "Paliwo · pojemnosc · moc · skrzynia" (tylko to, co jest uzupelnione), dolny pasek: "Rata od" + kwota 30 px po lewej, granatowy przycisk "Zobacz oferte" po prawej (zloty na hover karty). Helper specLine w obu plikach.
- Filtry na /ogloszenia (app/ogloszenia/ListingFilters.tsx, stan w URL): Marka, Model (grupy jak w hero, zalezny od marki), Rata max, Sortuj (rata, rok, przebieg), Rok od/do, Paliwo, Skrzynia; opcje tylko z aktualnych ofert kategorii, z liczba ofert. Komputer: staly panel (bez sticky), telefon: przyklejony pasek "Filtry" + "Sortuj", panel pelnoekranowy z "Pokaz N ofert". Pola uzywaja HeroSelect (wariant "filter", z etykieta nad wartoscia). Brak wynikow po filtrach: komunikat "Brak ofert dla wybranych filtrow"; sama marka/model z wyszukiwarki dalej pokazuje blok "sprowadzimy" + inne oferty.
- Wyglad /ogloszenia: tlo z gradientem, ciemny naglowek ze zlota poswiata, przycisk "Wszystkie kategorie" zamiast "← Kategorie", karty pojawiaja sie kolejno (klasa .card-in w globals.css, animation-fill backwards zeby nie blokowac hover), pasek zaufania pod filtrami (3 punkty - TRESC DO AKCEPTACJI PRAWNIKA).
- Navbar: cienka linia i cien pod menu (odcina sie od ciemnych banerow).
- Kafelki "Czego szukasz?" (CategoryStrip): wieksze, ukosc 3:4, tekst na gradiencie; ostatni kafelek nazwany "Domy i pawilony" (test homepage zaktualizowany).
- Znaczek "Nowe" znika sam po 5 dniach od dodania ogloszenia (lib/listings/badge.ts, visibleBadge); "Promocja" nie wygasa; w bazie nic sie nie zmienia.
- Pulapka: NIE laczyc w jednym style={{}} skrotu `background` i `backgroundColor` (React przy nawigacji kasuje kolor -> czarne tlo w trybie ciemnym). Uzywac backgroundColor + backgroundImage.
- Ostrzezenie "hydration mismatch" z atrybutami bis_skin_checked = rozszerzenie przegladarki (antywirus), nie blad kodu; sprawdzac w oknie incognito.

### Do zrobienia (nastepne kroki)
1. Przetestowac: hero (marka/model spoza oferty -> "Pokaz oferty"), blok braku wynikow + mail "Szukany pojazd", zaznaczanie zdjec w adminie; potem npm run build, npx playwright test (testy hero/ogloszenia moga wymagac aktualizacji po zmianie listy rozwijanej na wlasny komponent).
2. Admin: podpowiedzi marki/modelu i pole "wersja" sa zrobione; zostaje opcjonalny przycisk "Uporzadkuj nazwy" (normalizacja starych ogloszen) i normalizacja tytulow (np. "BMW 5 Series 530d xDrive").
3. Odswiezenie wygladu /pawilony (tak samo jak /ogloszenia: naglowek, tlo, animacje kart); na /ogloszenia opcjonalnie "chipy" aktywnych filtrow.
4. Zapis na powiadomienia o ofertach (nazwa i dopisek "bez spamu, tylko ..." do ustalenia): osobny, niezaznaczony checkbox z uczciwa trescia zgody, zapis daty/tresci/IP, link do wypisu, rozwazyc potwierdzenie mailem; zapytanie != zgoda.
5. Panel "Kontakty" w adminie (filtr "ze zgoda marketingowa", eksport CSV); docelowo zewnetrzny CRM (np. HubSpot) - nie budowac wlasnego.
6. Dla prawnika dopisac: zgody marketingowe, nazwa i tresc zapisu na powiadomienia, przechowywanie zgod.
7. Dalej z ogolnej listy: baner /pawilony, grafika hero "zakres", pakiet dla prawnika, social media, Google Business Profile.

## Lista kontrolna PRZED STARTEM PRODUKCYJNYM

- lib/config/site.ts: ALLOW_INDEXING = true (teraz false, strona jest zablokowana przed Google).
- lib/config/contact.ts: wpisac prawdziwy numer telefonu (pusty = przyciski Zadzwon ukryte).
- Konsultacja z prawnikiem: adres w stopce/regulaminie, regulamin, polityka prywatnosci, zasady reklamowania uslug finansowych, zgody na opinie.
- lib/config/hero-slides.ts: uzupelnic warunki promocji (slajd 1) albo enabled: false.
- Wizytowka Google (adres ukryty lub prawdziwy coworking), potem slajd z opiniami.
- Social media (Facebook, Instagram): dopiero po powyzszym.
- FAQ (lib/content/faq.ts, strona /pomoc): tresc robocza, do przejrzenia przez prawnika: nazwa roli Fidens (posrednik leasingowy; unikac "niezalezny doradca finansowy", nie uzywac "broker ubezpieczeniowy"), prezentacja raty "od" w ogloszeniach, ubezpieczenia i rejestracja pojazdu, obietnice dot. czasu decyzji.
- RODO: polityka prywatnosci i cookies, klauzule informacyjne, regulamin uslug drogą elektroniczną, rejestr czynnosci przetwarzania, procedury retencji i naruszen, umowy powierzenia, analiza ryzyka CRM, zarzadzanie zgodami marketingowymi, weryfikacja niezbednosci kopii dowodow. Szczegoly: dokument w Projekcie Fidens (claude/fidens-rodo-i-standard-seo.md).
- Marketing telefoniczny i e-mailowy: osobna zgoda takze w B2B (Prawo komunikacji elektronicznej, art. 398); odpowiedz na zapytanie klienta to nie zgoda na marketing; formularz ma rozdzielac te dwie sytuacje.
- Baner cookies i analityka dopiero po zgodzie; nie zbierac kopii dowodow/PESEL przez formularz na stronie.
- Mapa fraz SEO z FAQ wstepna: zweryfikowac w Keyword Planner / Senuto / Ahrefs przed startem; "najem dlugoterminowy" uzyc tylko jesli Fidens to oferuje.
- Przed startem: pelny zestaw testow Playwright (npx playwright test) i PageSpeed.

### Sesja 8.12.2026 (pozny wieczor) - lifting strony (ODTWORZONE z pamieci, sprawdz) - zmiany PO ostatnim pushu, jeszcze bez builda/testow
- /ogloszenia: usuniety filtr "Rata max" (zostaly sortowania po racie); filtry marka/model/rok/paliwo/skrzynia/sortuj, chipy aktywnych filtrow z linkiem usuwajacym filtr, pasek zaufania pod filtrami.
- Czcionki: Geist (tekst, wczesniej Arial) + Plus Jakarta Sans (naglowki h1-h3, `--font-display`) w layout.tsx i globals.css; animacja kafelkow `.card-in` (wylaczana przy prefers-reduced-motion).
- Naglowki kategorii: zdjecie na calej szerokosci z rownym, lekkim przyciemnieniem (bez gradientu), bialy tytul z cieniem, zlota kreska; przycisk "Wszystkie kategorie" z ikona; CategoryPills z trybem onDark.
- Strona glowna: kafelki kategorii z licznikami ofert i zdjeciem (CategoryStrip), pasek zaufania, `Reveal` (pojawianie sie sekcji przy przewijaniu), nazwa kategorii "Domy i pawilony", kafelki "Najnowsze oferty" z linia specyfikacji i duza rata.
- Navbar: cienka ramka i cien pod menu.
- /pawilony: ten sam lifting (naglowek ze zdjeciem, karty).
- Plakietka "Nowe" znika po 5 dniach (lib/listings/badge.ts); "Promocja" bez zmian.
- Admin: /admin/ogloszenia/porzadkuj ("Uporzadkuj nazwy") - podglad zmian marka/model/wersja, zaznaczanie, "Zastosuj zaznaczone".
- lib/vehicles/format.ts: wzorce BMW "5 Series ..." -> "Seria 5". Znany brak: "C-Class C 220 d".
- DO USTALENIA pozniej: kierunek "zeby strona zyla i budzila zaufanie" (zdjecia, ruch, sekcja "Dlaczego Fidens", prawdziwe opinie, dane firmy w stopce - potrzebne: nazwa, NIP, adres, telefon, e-mail).

## Sesja 8.12.2026 (noc) - strona ogloszenia, transport ciezki, stan

**Zmiany schematu Supabase (wykonane recznie w SQL Editor, brak folderu migrations):**
- `listings.transport_kind text check (in 'ciagnik','naczepa')` - tylko dla vehicle_type = ciezki_transport. Gdy puste, lista zgaduje po marce/nazwie (naczep, przyczep, trailer, marki naczep).
- `listings.vehicle_condition text default 'uzywany' check (in 'nowy','uzywany')` - null dla maszyna_przemyslowa. Pawilony maja osobna strone, bez stanu.

**Kod:**
- `/ogloszenia/[slug]`: nowy naglowek (zlota kreska, duzy tytul, "pigulki" z ikonami: stan, rok, przebieg, paliwo, pojemnosc, moc, skrzynia), karty rounded-2xl, lista zaufania pod kalkulatorem ("Leasing dla firmy", "Zajmujemy sie calym procesem"), `components/BackLink.tsx` ("Wroc do listy" - router.back gdy klient przyszedl z /ogloszenia, inaczej link do kategorii).
- `/ogloszenia`: przelacznik typu w Transporcie ciezkim (`?typ=ciagniki|naczepy`), filtr "Stan" (`?stan=nowy|uzywany`), plakietki Nowe/Promocja na zdjeciu kafelka + "Nowy", tytul kafelka min. 2 linie (rowne kafelki), ikona przebiegu = polokrag z wskazowka (tez na stronie glownej).
- Formularze admina: pola "Rodzaj (transport ciezki)" i "Stan".
- Do ujednolicenia: hasla zaufania na stronie glownej i /ogloszenia nadal "Finansowanie dla firm i JDG" / "Pomagamy w calym procesie" (do prawnika).

### PageSpeed (mobile, 8.12.2026 22:46, przed poprawkami kontrastu) - do porownania po wdrozeniu
| Strona | Wydajnosc | Dostepnosc | Najlepsze praktyki | SEO |
|---|---|---|---|---|
| / | 99 | 96 | 100 | 66 |
| /ogloszenia?kategoria=osobowe_dostawcze | 99 | 90 | 100 | 69 |
| /ogloszenia/bmw-seria-3-330i-... | 100 | 88 | 100 | 66 |
- LCP 1,3-1,9 s, CLS 0, TBT do 20 ms. SEO 66-69 tylko przez zablokowane indeksowanie (ALLOW_INDEXING=false) - wzrosnie po starcie produkcji.
- Do poprawy: kontrast szarych tekstow (#888/#aaa -> #5f6b7a/#6b7686, zrobione), nazwy suwakow kalkulatora i przyciskow filtrow (aria-label, zrobione), male elementy dotykowe (miniatury/kropki karuzeli, do zrobienia), zdjecia kategorii (oszczednosc 99-224 KiB).

### PageSpeed - wyniki po poprawkach (mobile, 8.12.2026 ok. 23:15)
| Strona | Wydajnosc | Dostepnosc | Najlepsze praktyki | SEO |
|---|---|---|---|---|
| / | 99 | 100 | 100 | 66 |
| /ogloszenia?kategoria=osobowe_dostawcze | 100 | 100 | 100 | 69 |
| /ogloszenia/bmw-seria-3-... | 100 | 100 | 100 | 66 |
- Co zalatwilo dostepnosc: ciemniejsze szare teksty (#888/#8a94a6/#9ca3af/#aaa -> #5f6b7a/#6b7280/#6b7686), jasniejsze teksty w stopkach (0.3/0.5 -> 0.65/0.7), link "Zobacz wszystkie" (#8F5F00), aria-label suwakow i filtrow, cele dotykowe min. 24 px (suwaki h-6, linki okruszkow/stopki py-1, kropki karuzeli 24x24).
- Metoda: pagespeed.web.dev w przegladarce Claude; elementy z kontrastem znajdowane skryptem liczacym kontrast na zywej stronie (bez zewnetrznych bibliotek). SEO 66-69 = tylko zablokowane indeksowanie.

### Sesja 8.12.2026 (po polnocy) - obrazy, PageSpeed desktop, elementy zaufania (zmiany na dysku, jeszcze bez builda i pushu)
- Obrazy w public/ (hero, kategorie, pawilony) przeskalowane i przekompresowane (mozjpeg, progressive): 10,3 MB -> 6,1 MB, nazwy plikow bez zmian. Kafelki kategorii 1000 px, banery 1920 px, hero 1600 px, pawilony do 1600 px. Oryginaly sa w historii gita.
- next.config.ts: images.formats = AVIF + WebP (mniejsze pliki ze zdjec ogloszen z Supabase).
- PageSpeed desktop (przed wdrozeniem tych zmian): / 99/100/100/66, /ogloszenia 100/100/100/69. Glowna uwaga "Ulepsz dostarczanie obrazow" dotyczyla LOGO w pasku (jasne.png 896 px, ok. 200 KB, wyswietlane ok. 150 px), a nie zdjec kategorii: jasne.png zmniejszone do 450x135 (ok. 20 KB), width/height w Navbar.tsx zmienione na 450/135; ciemne.png (nieuzywany nigdzie w kodzie, 177 KB) mozna usunac z repo. Zostaje: AVIF dla zdjec ofert, drobne "zwieksz kompresje" (kafelki ofert), render-blocking CSS (ok. 100 ms), LCP hero bez fetchpriority (priority na obrazie hero w HeroSearch do rozwazenia). Po pushu zmierzyc ponownie.
- Zaufanie: app/components/SiteFooter.tsx (wspolna stopka na / i /ogloszenia; kolumny: marka + opis, linki, kontakt), dane firmy w lib/config/company.ts (legalName, nip, address, email, registry; puste = ukryte; telefon z contact.ts), app/components/WhyFidens.tsx (4 punkty, "Dlaczego Fidens?", przed "Jak to dziala?"), app/components/Reviews.tsx + lib/config/reviews.ts (sekcja opinii ukryta, dopoki lista pusta; tylko prawdziwe opinie za zgoda klienta). TRESCI DO AKCEPTACJI PRAWNIKA: opis w stopce ("Posrednik leasingowy dla firm..."), 4 punkty "Dlaczego Fidens".
- Uwaga do decyzji: krok "Decyzja w 60 minut" w "Jak to dziala?" na stronie glownej koliduje z zasada "nie obiecywac terminow decyzji" - do zmiany lub potwierdzenia z prawnikiem.

### Sesja 9.12.2026 (po polnocy, MacBook) - kierunek "usluga przed katalogiem" (zmiany w kodzie, bez builda i pushu)
- Decyzja: strona ma wygladac jak firma finansujaca (leasing dla firm) z duza wyszukiwarka ofert, a nie jak portal ogloszeniowy; wizualizacja w Claude (artefakt "koncepcja strony glownej"). Nic nie kopiujemy od konkurencji (zwlaszcza speclease.pl).
- Slowo "posrednik": Piotr obawia sie, ze odstrasza (skojarzenie z drozej). Na stronie widoczne tylko w stopce (zmienione na "Leasing i finansowanie dla firm: ...") i w FAQ (lib/content/faq.ts, zdanie "Fidens jest posrednikiem leasingowym dla firm" - zostawione ze wzgledu na jasnosc roli, do konsultacji z prawnikiem). Naglowek hero nie uzywa tego slowa.
- Zmiany: HeroSearch.tsx - stale elementy pod slajdami (przycisk "Zapytaj o finansowanie" -> /kontakt (wczesniej "Wyceń finansowanie" - zmienione 9.12, bo finansowania nie mozna wycenic), "Takze dla nowych firm", "Caly proces w jednym miejscu"); nowa sekcja app/components/ThreeWays.tsx ("Trzy drogi do finansowania": katalog / wycena / na zamowienie) miedzy hero a kategoriami; CategoryStrip: "Sprzet dostepny do sfinansowania"; "Najnowsze oferty" -> "Dostepne od reki"; krok 2 w "Jak to dziala?" -> "Przygotowujemy propozycje finansowania" (bez terminu decyzji); app/components/CtaBand.tsx przed stopka; pod rata na kartach (strona glowna i /ogloszenia) dopisek "Rata podglądowa, nie stanowi oferty." (wczesniej na kartach nie bylo zadnej notki; notka jest w kalkulatorze, FAQ i regulaminie); test w tests/homepage.spec.ts.
- Plan dalej: (2) przepisac "O nas / Poznaj Fidens" pod SEO, (3) osobne strony uslugowe per kategoria, (4) dzial "Realizacje" (Piotr ma prawdziwe realizacje; potrzebne: zdjecie wlasne, typ sprzetu, branza, 2 zdania, zgoda klienta; bez nazwisk bez pisemnej zgody; sformulowania typu "szybko i sprawnie" do prawnika), (5) plan SEO (mapa fraz).

### Sesja 9.12.2026 (wieczor, PC) - "O nas" przebudowana (zmiany w kodzie, bez builda i pushu)
- Pull na PC (2411041), potem nowa strona app/o-nas/page.tsx: H1 "Leasing dla firm - poznaj Fidens" (bez slowa "posrednik" w naglowkach), nowe title/description, canonical, Open Graph, JSON-LD AboutPage (powiazany z Organization z layout.tsx), wspolne CtaBand i SiteFooter. Sekcje: hero ze zdjeciem (hero/maszyny.jpg), 3 atuty, "Czym zajmuje sie Fidens" + "Dla kogo", "Co mozesz sfinansowac" (kafelki ze zdjeciami + kafelek "Nie ma Twojej kategorii?" -> /kontakt), "Jak pracujemy" (4 kroki, bez terminow), 4 pytania FAQ z lib/content/faq.ts, animacje Reveal.
- Usuniete z "O nas" niepotwierdzone obietnice ("sprawdzeni dostawcy, zweryfikowani", "najwieksze banki w Polsce"). TRESC DO AKCEPTACJI PRAWNIKA: opis roli Fidens ("nie jestesmy bankiem ani firma leasingowa"), proces, zakres finansowania.
- Napis "Wyceń finansowanie" zamieniony na "Zapytaj o finansowanie" (HeroSearch.tsx, ThreeWays.tsx - tag "Zapytanie", o-nas, test w tests/homepage.spec.ts).
- Zasada kolorow przyciskow: oferty = bialy na ciemnym tle (pasek) / granatowy na jasnym; kontakt i kalkulacja = zloty; dodatkowy = bialy z granatowa ramka. Hero na stronie glownej bez zmian (do decyzji). Aktywny link w pasku jest jasniejszy (aria-current) - zostaje.
- Dalej: (2) plan SEO / mapa fraz, (3) strony uslugowe per kategoria, (4) dzial "Realizacje" (potrzebne od Piotra: zdjecie, typ sprzetu, branza, 2 zdania, zgoda klienta).

### Sesja 9.12.2026 (wieczor, PC) - dane firmy, plan SEO, Etap A (adresy kategorii)
- Dane firmy uzupelnione: `lib/config/company.ts` (CAPITAL LEASE sp. z o.o., NIP 5252830790, KRS 0000852868, ul. Rumiankowa 11A/2, 05-077 Warszawa; email pusty), `/regulamin` i `/polityka` (REGON 386664407 tylko w regulaminie; zostaly placeholdery `[DATA]`), stopka "Fidens, marka CAPITAL LEASE sp. z o.o.". Do zrobienia: skrzynka kontakt@fidens.pl musi istniec; prawnik ma sprawdzic relacje nazwa/marka i definicje "Fidens/Usługodawca".
- Plan SEO w Projekcie Claude: `claude/fidens-plan-seo.md` (struktura `/leasing/...`, `/ogloszenia/...`, poradniki, Realizacje, checklista techniczna). Zasada: bez slowa "posrednik/broker/doradca" w hero, naglowkach, title strony glownej.
- Etap A: stale adresy kategorii `/ogloszenia/osobowe-i-dostawcze`, `/transport-ciezki`, `/maszyny-budowlane`, `/maszyny-przemyslowe`. Mapowanie w `lib/config/categories.ts` (`categoryPath`, tytuly SEO). Cienkie strony-wrappery w `app/ogloszenia/<slug>/page.tsx` wstrzykuja `kategoria` + `_fixed=1` do `OgloszeniaPage`. Stary `/ogloszenia?kategoria=...` robi 301 na nowy adres (reszta filtrow zostaje). Zaktualizowane linki (CategoryStrip, CategoryPills, HeroSearch, o-nas, faq, hero-slides, [slug] backHref, klucze licznikow na stronie glownej), canonical/OG, sitemap, testy Playwright (+ test przekierowania).
- Nastepne: Etap B (strony `/leasing/{kategoria}/`), Etap C (tytuly ogloszen, blok "Finansowanie tego pojazdu", poradniki, Realizacje).

### Sesja 9.12.2026 (wieczor, PC) - Etap B i C SEO: strony /leasing, poradniki, ogloszenia
- Etap B: 8 stron uslugowych `/leasing/{pawilony, maszyny-budowlane, samochody-osobowe, samochody-dostawcze, samochody-ciezarowe, maszyny-przemyslowe, dla-nowych-firm, zwrotny}`. Tresci w `lib/content/leasing-pages.ts` (ROBOCZE, do akceptacji prawnika), szablon `app/leasing/[kategoria]/page.tsx` (hero, sekcje, FAQ z `lib/content/faq.ts`, JSON-LD Service/Breadcrumb/FAQ, canonical). `/leasing` ma liste linkow do tych stron. Wszystkie w sitemap.
- Etap C: ogloszenia (`app/ogloszenia/[slug]/page.tsx`) - title "{tytul} – na sprzedaz i w leasingu | Fidens", description z danych oferty (nie z opisu importowanego), canonical, blok "Finansowanie tego pojazdu/maszyny" (tresc zalezy od VAT-marza i stanu, linki do /leasing/...).
- Poradniki: `/poradniki` + 2 artykuly (`lib/content/guides.ts`, `app/poradniki/[slug]/page.tsx`): "nowa-firma-jak-przygotowac-zapytanie-o-leasing" i "pawilon-wymagania-i-dokumenty-do-leasingu". Tytuly celowo inne niz strony /leasing, zeby nie konkurowaly o ta sama fraze. Kolejne tematy: plan SEO pkt 4.
- Zasada tresci: bez "posrednik/broker/doradca", bez obietnic i limitow instytucji, bez porad podatkowych; "zalezy od indywidualnej oceny instytucji finansujacej".
- Do zrobienia: /realizacje (dopiero z prawdziwymi danymi: zdjecie, sprzet, branza, 2-3 zdania, zgoda klienta; pusta strona nie jest wdrazana), akceptacja prawnika, weryfikacja fraz (Search Console/Senuto/Ahrefs), `ALLOW_INDEXING = true` w `lib/config/site.ts` przy starcie, kolejne poradniki.

### Sesja 9.12.2026 (noc, PC) - powiadomienia o ofertach, drobne zmiany, wspolny naglowek sekcji
- Zapis na powiadomienia o ofertach (e-mail, JEDEN krok = single opt-in, tak jak zgoda w formularzu kontaktowym; swiadoma decyzja Piotra, nie wracac do double opt-in bez rozmowy): formularz `app/components/NotifyForm.tsx` (w stopce, wariant ciemny; wariant `strip` + `category` zostal w kodzie, ale nigdzie nie jest uzyty), akcja `app/powiadomienia/actions.ts` (honeypot, limit 5 zapisow / 10 min z IP, duplikat = sukces bez ujawniania, dodanie kontaktu do segmentu Resend "Fidens - Zgoda marketingowa"), tresc zgody i wersja w `lib/config/newsletter.ts` (zmiana tekstu = podniesc `CONSENT_VERSION`). Zgoda domyslnie niezaznaczona, wymagana takze po stronie serwera.
- Baza: tabela `marketing_consents` (SQL w `sql/marketing_consents.sql`; email, source, category, consent_text, consent_version, ip_address, user_agent; unikalny lower(email); RLS: zapis tylko serwer przez service_role, odczyt/usuwanie dla zalogowanego admina). Trzeba uruchomic w Supabase (jesli tabela juz istnieje: `alter table ... add column if not exists category text`).
- Panel `/admin/zapisy` (lista + "Pobierz CSV"), link "Zapisy" w menu admina. Usuniecie zapisu w panelu NIE usuwa kontaktu z Resend (usunac recznie). Polityka §8 dopisany akapit o zapisie bez zapytania i dowodzie zgody.
- Tekst formularza: "Nowe oferty i promocje na Twoj e-mail" / "Chce byc na biezaco" (slowo "lista" odrzucone). Obietnica "promocje i rabaty" - Piotr musi faktycznie wysylac wiadomosci.
- Stopka: usuniety adres z bloku Kontakt (brak fizycznego biura; adres siedziby zostaje w regulaminie/polityce - do pytania do prawnika).
- Promo-slajd w hero wylaczony (`enabled: false` w `lib/config/hero-slides.ts`); email firmy `biuro@fidens.pl`; tymczasowy telefon `+48 000 000 000` (ZMIENIC przed startem); skrzynka biuro@fidens.pl musi istniec; przyciski hero: oferty = bialy/granatowy, kontakt = zloty.
- Testy: selektor `LISTING_CARD` w ogloszenie-detail/ogloszenia-list (linki kategorii `/ogloszenia/<slug>` nie sa kartami ofert).
- Wspolny naglowek sekcji `app/components/SectionHeading.tsx` (zlota kreska, napis nad naglowkiem, naglowek, opis; `size="md"` = sama kreska) uzyty na stronie glownej, /o-nas, /leasing, /leasing/{kategoria}, /pomoc, /poradniki/{slug}. Sekcja "Co mozesz sfinansowac" na /o-nas: napis "Zakres finansowania", gradient i rozmyte plamy w tle.
- Pakiet dla prawnika (`claude/fidens-pakiet-dla-prawnika.md`) oraz plan social media i analityki (`claude/fidens-social-i-analityka.md`) sa w Projekcie Claude. Social media odlozone (posty z realizacji).
- Do zrobienia: baner cookies + analityka (zalecana bez cookies), UTM w formularzu kontaktowym (+ wpis w polityce), /realizacje (po dostarczeniu danych), kolejne poradniki, Google Business Profile, FAQ "maszyny rolnicze/sprzet medyczny" (decyzja), `[DATA]` w regulaminie/polityce, prawnik (na koniec), `ALLOW_INDEXING = true`, Search Console + sitemap.

## Sesja 9-10.12.2026 (noc, PC) - ciag dalszy: analityka, zrodlo zapytan, kontakt, nazwy, poczta

- Analityka: Vercel Web Analytics bez cookies (`@vercel/analytics`, komponent `app/components/AnalyticsClient.tsx`, `beforeSend` pomija `/admin`). Wlaczona w panelu Vercel. Baner cookies niepotrzebny (do potwierdzenia przez prawnika); przy przyszlych reklamach/GA4 - baner + zgoda. Polityka §7 zaktualizowana.
- Zrodlo zapytan: pole opcjonalne "Skad wiesz o Fidens?" (`lib/config/heard-from.ts`: Google, Facebook, Instagram, polecenie, inne; Otomoto usuniete) + UTM czytany TYLKO z adresu /kontakt (`utm_source/medium/campaign`, nic nie zapisujemy w przegladarce - bez zgody cookies). Kolumny `heard_from`, `utm` w `contact_requests` (SQL: `sql/contact_requests_source.sql`; TRZEBA uruchomic w Supabase). Widoczne w `/admin/zapytania` ("Skad wie", "Kampania") i w mailu. Statystyke zrodel mozna policzyc w Supabase (grupowanie po `heard_from`); pomysl na przyszlosc: zakladka "Statystyki" w adminie.
- Kontakt widoczny: telefon i e-mail w Navbarze (desktop `xl`, ikona na mobile, "Zadzwon" w szufladzie), na ogloszeniu (przycisk "Zadzwon" + linia z samym e-mailem), na /kontakt (ramka "Wolisz kontakt bezposredni?"). Ekran po wyslaniu zapytania: cienka linia, "Masz watpliwosci? Zadzwon, chetnie pomozemy." + numer w pigulce (bez e-maila). `ContactLine.tsx` ma prop `only="email"|"phone"`.
- Podobienstwo do konkurenta (speclease.pl) - zmiany, zeby strona byla wlasna (NIE wspominac nic o tym prawnikom - decyzja Piotra): nowy styl naglowkow (zloty pasek z lewej / pigulka na srodku, bez kresek i wersalikow), sekcja "Od zapytania do odbioru" z ikonami, przycisk "Zapytaj o finansowanie" -> "Sprawdz finansowanie" (Navbar, hero, ThreeWays, o-nas, poradniki, FAQ, strony uslugowe z koncowka np. "Sprawdz finansowanie maszyny"), "Nie widzisz tego, czego szukasz?" -> "Potrzebujesz czegos innego?", "Dlaczego Fidens?" -> "Co zyskujesz z Fidens", "Poznaj Fidens" -> "O nas". Meta description/keywords/OG w `app/layout.tsx` oczyszczone.
- Navbar desktop: "Wszystkie ogloszenia" zlote (hover: uniesienie + cien), "Sprawdz finansowanie" biale z blyskiem (`nav-shine`). Menu mobilne bez zmian.
- Kafelki kategorii na stronie glownej: na desktopie kwadrat (`lg:aspect-square`) zamiast 3:4 - mniej przycinania zdjec.
- Koszty (ceny netto, grudzien 2026, do sprawdzenia przed zakupem): Vercel Hobby tylko do uzytku niekomercyjnego -> Pro ok. 20 USD/mies. (ok. 80 zl); Supabase Free (pauza po tygodniu bezczynnosci) -> Pro 25 USD (ok. 100 zl), gdy beda prawdziwe zapytania; Resend Free 3000 maili/mies. (100/dzien); domena .pl ok. 20-70 zl/rok (uwaga na cene odnowienia); telefon: wlasny numer 0 zl albo VoIP od ok. 30 zl/mies.; analityka/social darmowe. Wariant "rozsadny start": ok. 90 zl/mies.
- Poczta firmowa: domena kupiona w Hostido. Decyzja: start od Zoho Mail Lite (ok. 1 USD/mies., rozliczenie roczne; sprawdzic IMAP w planie), pozniej ewentualnie Google Workspace Starter (31,50 zl/mies. w abonamencie rocznym) - przeniesienie: migracja poczty przed zmiana MX. Hostido NVME 2 (99 zl netto/rok, nielimitowane skrzynki, IMAP, tylko webmail Roundcube) i Purelymail (10 USD/rok) rozwazone i odlozone. Wymagania: synchronizacja wyslanych/odebranych przez IMAP na Android (pozniej iPhone), PC, MacBook; jedna skrzynka `biuro@fidens.pl`.
- DNS (do zrobienia): rekordy weryfikacji/MX/SPF/DKIM z Zoho w panelu DNS Hostido; jeden wspolny rekord SPF (Zoho + Resend); rekordy DKIM Resend; A/CNAME strony na Vercel; DMARC; test dostarczalnosci do Gmaila i Outlooka.
- Testy po zmianach: wszystko przechodzi (npm run build + npx playwright test).
- Do zrobienia: prawdziwy numer telefonu (`lib/config/contact.ts`), skrzynka biuro@fidens.pl, plan Vercel Pro przed startem/reklamami, `[DATA]` w regulaminie/polityce, `ALLOW_INDEXING = true`, Search Console, Google Business Profile, /realizacje, poradniki, FAQ (maszyny rolnicze/sprzet medyczny), prawnik na koniec (m.in. czy analityka bez cookies nie wymaga banera).

## Sesja 11-12.12.2026 (noc) - bezpieczenstwo i poczta Zoho

### Bezpieczenstwo (zrobione)
- Supabase: wylaczone "Allow new users to sign up" (admin = kazdy zalogowany, polityki `auth.role()='authenticated'`, wiec rejestracja musi zostac wylaczona).
- RLS: usunieta polityka publicznego INSERT na `contact_requests`; zapis i licznik rate limitu w `app/kontakt/actions.ts` ida przez `createServiceClient()` (wczesniej anon nie mial SELECT, wiec limit zawsze liczyl 0).
- Rate limit 3 zapytania / 10 min / IP dziala tylko gdy `NODE_ENV === "production"` (testy Playwright nie trafiaja w limit).
- Formularz: limity dlugosci pol, `Number.isFinite`, ogolny komunikat bledu (szczegoly w console.error).
- `app/admin/ogloszenia/otomoto-actions.ts` i `otomoto-photos-actions.ts`: sprawdzenie zalogowanego usera; URL zdjec tylko https.
- Cron: `if (!process.env.CRON_SECRET || authHeader !== ...)` - bez sekretu brak dostepu.
- `next.config.ts`: naglowki X-Content-Type-Options, X-Frame-Options SAMEORIGIN, Referrer-Policy, Permissions-Policy (bez CSP).
- Powiadomienie o zapytaniu ma `replyTo: email klienta`.
- Niezdecydowane: MFA (TOTP) w panelu admina, Cloudflare Turnstile na formularzach, Vercel Pro (WAF) przed startem, Supabase Pro po pierwszych klientach.

### Poczta Zoho Mail (zrobione)
- Zoho Mail Lite (10 GB, 1 uzytkownik), centrum danych EU (`zoho.eu`). Skrzynka glowna `biuro@fidens.pl`, alias `kontakt@fidens.pl`.
- DNS w Hostido: MX `10 mx.zoho.eu.`, `20 mx2.zoho.eu.`, `50 mx3.zoho.eu.` (WAZNE: wartosc z kropka na koncu, inaczej Hostido dokleja domene); SPF `v=spf1 include:zohomail.eu ~all`; DKIM `zmail._domainkey`; TXT weryfikacji Zoho.
- Resend dziala osobno na subdomenie `send` (MX + SPF + `resend._domainkey`) - nie ruszac. DMARC `p=quarantine; adkim=s; aspf=s`.
- Test: DKIM PASS, DMARC PASS; SPF u Gmaila pokazal FAIL zaraz po zmianie (cache starego rekordu); pierwszy test wpadl do spamu (nowa domena, krotka tresc). Do ponowienia po godzinach.
- Powiadomienia z formularza i cron `listing-reminders` ida teraz na `biuro@fidens.pl` (wczesniej Gmail).
- Do zrobienia w Zoho: nazwa nadawcy ("Piotr Z" -> Piotr Ziolkowski | Fidens, alias: Fidens), podpis, IMAP + aplikacje (Android, PC, MacBook, pozniej iPhone), ukladu odpowiedzi (Ustawienia -> Poczta -> Tworzenie). Opcjonalnie: stary rekord `mail A 185.110.51.6` i `x._domainkey` (stary klucz Hostido) usunac pozniej; `rua=` w DMARC; SPF `~all` -> `-all` po tygodniu.

### Do zrobienia przed startem (styczen 2027)
- Prawdziwy numer telefonu w `lib/config/contact.ts` (nadal `+48 000 000 000`), `[DATA]` w regulaminie/polityce, `ALLOW_INDEXING = true`, Search Console + sitemap, Google Business Profile, FAQ (maszyny rolnicze / sprzet medyczny), `/realizacje`, wiecej poradnikow, przeglad prawnika na koncu (w tym czy analityka bez cookies wymaga banera), decyzja Vercel Pro / Supabase Pro.

### Strategia i widocznosc (rozmowa 12.12.2026, noc)
- Model biznesu: Piotr ma dzialajacy kanal - ok. 5 umow miesiecznie od dostawcow, ktorzy polecaja klientow, oraz portfel stalych klientow biorących leasing od lat. Strona jest zapleczem (wiarygodnosc, ogloszenia dostawcow, formularz), a nie jedynym zrodlem klientow. Nowi klienci z SEO to najwolniejszy kanal.
- Decyzja: NIE robimy parametru `ref` per dostawca ani sekcji "Dla dostawcow" (na razie).
- Pomysly poza kodem (do rozpisania w planie 90 dni): lista klientow z terminami konca umow, opinie Google od 3-5 stalych klientow, krotkie realizacje (za zgoda), zgody marketingowe dla mailingu do obecnych klientow (ustalic z prawnikiem), pozyskanie 2-3 nowych dostawcow.
- Do ustalenia liczbowo: srednia prowizja z jednej umowy, ilu dostawcow daje te ~5 umow, ile godzin tygodniowo na sprzedaz.
- Widocznosc w odpowiedziach AI (GEO): Google Business Profile + opinie, spojne dane firmy (NAP) na stronie/Google/katalogach, dane strukturalne schema (Organization/LocalBusiness, FAQ, Service) - do zrobienia w kodzie, strony odpowiadajace na konkretne pytania, wzmianki poza wlasna strona, miesieczny test ~10 zapytan (np. "posrednik leasingowy Warszawa") w ChatGPT/Claude/Gemini.
