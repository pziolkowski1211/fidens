// TRESC ROBOCZA stron /leasing/{kategoria} - do akceptacji prawnika przed startem (patrz plan SEO).
// Zasady: bez slow "posrednik/broker/doradca", bez obietnic (stawki, terminy, limity instytucji),
// zawsze "zalezy od indywidualnej oceny instytucji finansujacej".

export type LeasingSection = { h2: string; p?: string[]; ul?: string[] }

export type LeasingPage = {
  slug: string
  metaTitle: string // bez " | Fidens" - dopisywane w route
  metaDescription: string
  h1: string
  eyebrow: string
  lead: string
  image: string
  sections: LeasingSection[]
  faqIds: string[]
  catalog?: { href: string; label: string }
  related: string[] // slugi innych stron /leasing
  cta: string
}

export const LEASING_PAGES: LeasingPage[] = [
  {
    slug: "pawilony",
    metaTitle: "Leasing pawilonów i domów modułowych dla firm",
    metaDescription:
      "Pawilony handlowe, biurowe, gastronomiczne i domy modułowe z możliwością finansowania dla firm. Zobacz oferty i zapytaj o leasing.",
    h1: "Leasing pawilonów i domów modułowych dla firm",
    eyebrow: "Pawilony i domy modułowe",
    lead:
      "Pawilon handlowy, biuro, lokal gastronomiczny czy dom modułowy do celów firmowych możesz sfinansować tak jak pojazd lub maszynę – ratami zamiast jednorazowego wydatku.",
    image: "/hero/pawilony.jpg",
    sections: [
      {
        h2: "Jakie obiekty można sfinansować",
        p: [
          "Pomagamy w finansowaniu obiektów modułowych przeznaczonych do działalności gospodarczej. Zapytaj także o obiekt od producenta, którego wybierzesz samodzielnie – nie musisz ograniczać się do ofert z naszej strony.",
        ],
        ul: [
          "pawilony handlowe, usługowe i gastronomiczne,",
          "pawilony biurowe i socjalne,",
          "domy modułowe użytkowane w firmie,",
          "kontenery i inne obiekty do celów biznesowych.",
        ],
      },
      {
        h2: "Warunki, które warto znać z góry",
        p: [
          "W naszej ofercie finansowanie pawilonów wymaga prowadzenia działalności gospodarczej co najmniej 12 miesięcy. Obiekt nie może być trwale związany z gruntem (np. posadowiony na fundamencie, który czyni go częścią nieruchomości).",
          "O możliwości finansowania decydują też konstrukcja, przeznaczenie i wartość obiektu oraz wymagania instytucji finansującej. Każde zapytanie oceniamy indywidualnie.",
        ],
      },
      {
        h2: "Z czego składa się rata",
        p: [
          "Na wysokość raty wpływają wartość obiektu, wpłata własna, okres finansowania i ewentualny wykup na koniec umowy. Dokładne warunki poznasz po rozpatrzeniu zapytania, bo zależą od indywidualnej oceny instytucji finansującej.",
        ],
      },
      {
        h2: "Jak to wygląda w praktyce",
        ul: [
          "Wybierasz obiekt z naszej oferty albo wskazujesz własny.",
          "Wysyłasz zapytanie z podstawowymi danymi o obiekcie i firmie.",
          "Przygotowujemy zapytanie do instytucji finansującej i prowadzimy Cię przez formalności.",
          "Po decyzji i podpisaniu umowy następuje odbiór obiektu.",
        ],
      },
    ],
    faqIds: ["finansowanie-pawilonu", "pawilon-od-wybranego-producenta", "jakie-dokumenty"],
    catalog: { href: "/pawilony", label: "Zobacz pawilony i domy modułowe" },
    related: ["dla-nowych-firm", "maszyny-budowlane", "zwrotny"],
    cta: "Zapytaj o finansowanie pawilonu",
  },
  {
    slug: "maszyny-budowlane",
    metaTitle: "Leasing maszyn budowlanych – koparki, ładowarki",
    metaDescription:
      "Finansowanie koparek, minikoparek, ładowarek i innych maszyn budowlanych, także używanych. Sprawdź oferty i zapytaj o leasing dla firmy.",
    h1: "Leasing maszyn budowlanych dla firm",
    eyebrow: "Maszyny budowlane",
    lead:
      "Koparki, minikoparki, ładowarki i inne maszyny budowlane – nowe lub używane – możesz sfinansować w leasingu, nie angażując całej kwoty na start.",
    image: "/kategorie/maszyny-budowlane.jpg",
    sections: [
      {
        h2: "Co możesz sfinansować",
        p: [
          "Finansowanie może obejmować maszyny nowe i używane. Możliwość i warunki zależą od rodzaju maszyny, jej stanu, wartości oraz wymagań instytucji finansującej.",
        ],
        ul: [
          "koparki i minikoparki,",
          "ładowarki i koparko-ładowarki,",
          "maszyny i osprzęt do robót ziemnych i budowlanych,",
          "sprzęt wybrany u dowolnego dostawcy, także spoza naszych ogłoszeń.",
        ],
      },
      {
        h2: "Leasing używanej maszyny",
        p: [
          "Przy maszynach używanych instytucja finansująca zwykle zwraca uwagę na stan techniczny, wiek i wartość sprzętu. Wymagania są różne i mogą się zmieniać, dlatego najlepiej opisać nam konkretną maszynę – sprawdzimy, jak wygląda jej finansowanie.",
        ],
      },
      {
        h2: "Wpłata, okres i wykup",
        p: [
          "Rata zależy od wartości maszyny, wpłaty własnej, okresu umowy i wykupu. Na stronie każdej oferty możesz ustawić te parametry w kalkulatorze i zobaczyć orientacyjną ratę. Ostateczne warunki zależą od indywidualnej oceny instytucji finansującej.",
        ],
      },
    ],
    faqIds: ["sprzet-uzywany", "od-czego-zalezy-rata", "wykup-i-oplata-koncowa"],
    catalog: { href: "/ogloszenia/maszyny-budowlane", label: "Zobacz maszyny budowlane w ofercie" },
    related: ["maszyny-przemyslowe", "samochody-ciezarowe", "dla-nowych-firm"],
    cta: "Zapytaj o finansowanie maszyny",
  },
  {
    slug: "samochody-osobowe",
    metaTitle: "Leasing samochodów osobowych dla firm",
    metaDescription:
      "Finansowanie samochodów osobowych i SUV-ów dla firm, nowych i używanych. Zobacz oferty, ustaw wpłatę i okres, zapytaj o leasing.",
    h1: "Leasing samochodów osobowych dla firm",
    eyebrow: "Samochody osobowe",
    lead:
      "Auto do prowadzenia firmy możesz sfinansować w leasingu lub pożyczce leasingowej. Wybierz samochód z naszych ofert albo wskaż własny – sprawdzimy możliwości.",
    image: "/kategorie/osobowe.jpg",
    sections: [
      {
        h2: "Leasing czy pożyczka leasingowa",
        p: [
          "Rodzaj finansowania zależy m.in. od sposobu sprzedaży pojazdu. W standardowym leasingu właścicielem przedmiotu pozostaje instytucja finansująca, a po zakończeniu umowy możesz go wykupić, jeśli umowa to przewiduje. W pożyczce leasingowej (np. przy pojazdach rozliczanych w procedurze VAT-marża) zasady własności mogą być inne i wynikają z umowy.",
          "Pomożemy dobrać wariant do konkretnego samochodu i Twojej sytuacji.",
        ],
      },
      {
        h2: "Auto nowe i używane",
        p: [
          "Finansowanie może obejmować pojazdy nowe i używane. Możliwość i warunki zależą od pojazdu, jego wieku i wartości oraz wymagań instytucji finansującej.",
        ],
      },
      {
        h2: "Wpłata, okres, wykup",
        p: [
          "W wyszukiwarce ofert możesz ograniczyć listę do pojazdów w wybranej racie, a na stronie oferty ustawić wpłatę i okres w kalkulatorze. To rata orientacyjna – ostateczne warunki zależą od indywidualnej oceny instytucji finansującej.",
        ],
      },
      {
        h2: "Ubezpieczenie i rejestracja",
        p: ["Po podpisaniu umowy pomagamy w sprawach związanych z ubezpieczeniem i rejestracją pojazdu."],
      },
    ],
    faqIds: ["leasing-a-kredyt", "czy-rata-jest-ostateczna", "ubezpieczenie-i-rejestracja"],
    catalog: { href: "/ogloszenia/osobowe-i-dostawcze", label: "Zobacz samochody w ofercie" },
    related: ["samochody-dostawcze", "dla-nowych-firm", "zwrotny"],
    cta: "Zapytaj o finansowanie samochodu",
  },
  {
    slug: "samochody-dostawcze",
    metaTitle: "Leasing samochodów dostawczych i busów do 3,5 t",
    metaDescription:
      "Finansowanie busów i samochodów dostawczych do 3,5 t dla firm. Sprawdź oferty, ustaw wpłatę i okres, zapytaj o leasing.",
    h1: "Leasing samochodów dostawczych i busów",
    eyebrow: "Samochody dostawcze do 3,5 t",
    lead:
      "Bus lub samochód dostawczy do 3,5 t to narzędzie pracy wielu firm: usługowych, budowlanych i kurierskich. Możesz je sfinansować ratami dopasowanymi do wpłaty i okresu.",
    image: "/kategorie/osobowe.jpg",
    sections: [
      {
        h2: "Co obejmuje ta kategoria",
        p: ["W tej kategorii mieszczą się pojazdy do 3,5 t. Cięższe samochody i ciągniki siodłowe znajdziesz na osobnej stronie o leasingu transportu ciężkiego."],
        ul: [
          "vany i busy dostawcze,",
          "samochody dostawcze z zabudową lub bez,",
          "pojazdy o dopuszczalnej masie całkowitej do 3,5 t.",
        ],
      },
      {
        h2: "Od czego zależy rata",
        p: [
          "Na ratę wpływają wartość pojazdu, wpłata własna, okres finansowania i wykup. W kalkulatorze przy ofercie ustawisz te parametry i zobaczysz ratę orientacyjną. Ostateczne warunki określa instytucja finansująca po indywidualnej ocenie.",
        ],
      },
      {
        h2: "Pojazd spoza naszej oferty",
        p: [
          "Nie musisz ograniczać się do ogłoszeń na naszej stronie. Wyślij informacje o wybranym pojeździe, a sprawdzimy możliwość jego sfinansowania.",
        ],
      },
    ],
    faqIds: ["jakie-pojazdy", "od-czego-zalezy-rata", "sprzet-spoza-ogloszen"],
    catalog: { href: "/ogloszenia/osobowe-i-dostawcze", label: "Zobacz samochody dostawcze w ofercie" },
    related: ["samochody-osobowe", "samochody-ciezarowe", "dla-nowych-firm"],
    cta: "Zapytaj o finansowanie busa",
  },
  {
    slug: "samochody-ciezarowe",
    metaTitle: "Leasing ciągników siodłowych, ciężarówek i naczep",
    metaDescription:
      "Finansowanie ciągników siodłowych, samochodów ciężarowych powyżej 3,5 t i naczep dla firm transportowych. Zobacz oferty i zapytaj o leasing.",
    h1: "Leasing samochodów ciężarowych, ciągników i naczep",
    eyebrow: "Transport ciężki",
    lead:
      "Ciągniki siodłowe, samochody ciężarowe powyżej 3,5 t i naczepy to duże kwoty. Leasing pozwala rozłożyć je na raty i rozwijać flotę stopniowo.",
    image: "/kategorie/transport-ciezki.jpg",
    sections: [
      {
        h2: "Co możesz sfinansować",
        ul: [
          "ciągniki siodłowe,",
          "samochody ciężarowe powyżej 3,5 t,",
          "naczepy i przyczepy.",
        ],
      },
      {
        h2: "Ciągnik i naczepa",
        p: [
          "Ciągnik i naczepę można rozpatrywać osobno lub razem, zależnie od tego, jak je kupujesz. W ofercie możesz przełączać widok między ciągnikami a naczepami.",
        ],
      },
      {
        h2: "Parametry finansowania",
        p: [
          "Wpłata własna, okres i wykup wpływają na ratę. Kalkulator przy ofercie pokazuje ratę orientacyjną, a ostateczne warunki zależą od indywidualnej oceny instytucji finansującej.",
        ],
      },
    ],
    faqIds: ["jakie-pojazdy", "wplata-wlasna", "wlasnosc-przedmiotu"],
    catalog: { href: "/ogloszenia/transport-ciezki", label: "Zobacz transport ciężki w ofercie" },
    related: ["samochody-dostawcze", "maszyny-budowlane", "dla-nowych-firm"],
    cta: "Zapytaj o finansowanie pojazdu",
  },
  {
    slug: "maszyny-przemyslowe",
    metaTitle: "Leasing maszyn przemysłowych – CNC, obróbka drewna",
    metaDescription:
      "Finansowanie nowych obrabiarek CNC, strugarek i maszyn do obróbki drewna dla firm. Zobacz oferty i zapytaj o leasing.",
    h1: "Leasing maszyn przemysłowych dla firm",
    eyebrow: "Maszyny przemysłowe",
    lead:
      "Obrabiarki CNC, strugarki i maszyny do obróbki drewna to inwestycja, którą można rozłożyć na raty. Sprawdź nasze oferty albo opisz maszynę, którą chcesz kupić.",
    image: "/kategorie/maszyny-przemyslowe.jpg",
    sections: [
      {
        h2: "Jakie maszyny",
        ul: [
          "obrabiarki CNC,",
          "strugarki i maszyny do obróbki drewna,",
          "inne urządzenia produkcyjne i wyposażenie firmowe – po wcześniejszym zapytaniu.",
        ],
      },
      {
        h2: "Sprzęt od wybranego dostawcy",
        p: [
          "Możesz ubiegać się o finansowanie maszyny od dostawcy, którego sam wybierzesz. Prześlij dane maszyny i jej wartość, a sprawdzimy możliwości.",
        ],
      },
      {
        h2: "Dokumenty i proces",
        p: [
          "Zakres dokumentów zależy od formy działalności i wartości przedmiotu. Po wysłaniu zapytania podpowiemy, co przygotować.",
        ],
      },
    ],
    faqIds: ["maszyny-urzadzenia-wyposazenie", "sprzet-spoza-ogloszen", "jakie-dokumenty"],
    catalog: { href: "/ogloszenia/maszyny-przemyslowe", label: "Zobacz maszyny przemysłowe w ofercie" },
    related: ["maszyny-budowlane", "dla-nowych-firm", "zwrotny"],
    cta: "Zapytaj o finansowanie maszyny",
  },
  {
    slug: "dla-nowych-firm",
    metaTitle: "Leasing dla nowych firm – od czego zależy decyzja",
    metaDescription:
      "Czy nowa firma może dostać leasing? Sprawdź, od czego zależy finansowanie na starcie działalności i jak się przygotować.",
    h1: "Leasing dla nowych firm",
    eyebrow: "Firma na starcie",
    lead:
      "Dopiero zakładasz firmę albo działasz krótko? Finansujemy także firmy na starcie. To, czy i na jakich warunkach, zależy od kilku czynników.",
    image: "/hero/maszyny.jpg",
    sections: [
      {
        h2: "Czy nowa firma może dostać leasing",
        p: [
          "Tak, finansujemy także firmy na starcie. Dostępność i warunki zależą od rodzaju i wartości przedmiotu, sytuacji przedsiębiorcy oraz wymagań instytucji finansującej; w niektórych przypadkach wystarczy niska wpłata własna.",
          "Nie obiecujemy jednak, że finansowanie jest możliwe zawsze i na każdych warunkach – każde zapytanie analizujemy indywidualnie.",
        ],
      },
      {
        h2: "Od czego zależy decyzja",
        ul: [
          "rodzaj i wartość finansowanego przedmiotu,",
          "wysokość wpłaty własnej,",
          "forma i staż działalności (przy niektórych przedmiotach, np. pawilonach, obowiązują dodatkowe wymagania dotyczące stażu),",
          "sytuacja finansowa przedsiębiorcy oceniana przez instytucję finansującą.",
        ],
      },
      {
        h2: "Jak się przygotować",
        p: [
          "Przygotuj dane firmy (lub informację o jej założeniu), opis przedmiotu, który chcesz sfinansować, oraz orientacyjną kwotę wpłaty własnej, jeśli ją planujesz. Zakres dokumentów podpowiemy po wysłaniu zapytania.",
        ],
      },
    ],
    faqIds: ["finansowanie-dla-nowej-firmy", "jakie-dokumenty", "wplata-wlasna"],
    related: ["samochody-osobowe", "maszyny-budowlane", "pawilony"],
    cta: "Zapytaj o finansowanie dla nowej firmy",
  },
  {
    slug: "zwrotny",
    metaTitle: "Leasing zwrotny – jak działa i kiedy warto",
    metaDescription:
      "Leasing zwrotny: firma sprzedaje posiadany sprzęt finansującemu i dalej z niego korzysta w ramach leasingu. Sprawdź, jak to działa.",
    h1: "Leasing zwrotny dla firm",
    eyebrow: "Leasing zwrotny",
    lead:
      "Masz w firmie pojazd lub maszynę, które są Twoją własnością, a potrzebujesz środków na rozwój? Leasing zwrotny pozwala dalej korzystać ze sprzętu i uwolnić zaangażowany w niego kapitał.",
    image: "/hero/maszyny.jpg",
    sections: [
      {
        h2: "Jak działa leasing zwrotny",
        p: [
          "Firma sprzedaje posiadany przedmiot instytucji finansującej, a następnie bierze go z powrotem w leasing i płaci raty zgodnie z umową. Przedmiot cały czas pozostaje w użytkowaniu firmy.",
        ],
      },
      {
        h2: "Kiedy rozwiązanie bywa rozważane",
        ul: [
          "gdy firma potrzebuje gotówki na rozwój lub bieżącą działalność,",
          "gdy większość kapitału jest zamrożona w sprzęcie, z którego korzysta na co dzień,",
          "gdy chce uporządkować finansowanie floty lub parku maszynowego.",
        ],
      },
      {
        h2: "O czym pamiętać",
        p: [
          "Możliwość zastosowania leasingu zwrotnego zależy od rodzaju i stanu przedmiotu, jego wyceny oraz oceny instytucji finansującej. Skutki podatkowe i księgowe warto omówić z księgowym przed podpisaniem umowy.",
        ],
      },
    ],
    faqIds: ["wlasnosc-przedmiotu", "wykup-i-oplata-koncowa", "jakie-dokumenty"],
    related: ["samochody-ciezarowe", "maszyny-budowlane", "dla-nowych-firm"],
    cta: "Zapytaj o leasing zwrotny",
  },
]

export function getLeasingPage(slug: string): LeasingPage | undefined {
  return LEASING_PAGES.find((p) => p.slug === slug)
}

// Krotkie nazwy do linkow "Zobacz tez"
export const LEASING_LINK_LABELS: Record<string, string> = {
  pawilony: "Leasing pawilonów i domów modułowych",
  "maszyny-budowlane": "Leasing maszyn budowlanych",
  "samochody-osobowe": "Leasing samochodów osobowych",
  "samochody-dostawcze": "Leasing samochodów dostawczych",
  "samochody-ciezarowe": "Leasing samochodów ciężarowych i naczep",
  "maszyny-przemyslowe": "Leasing maszyn przemysłowych",
  "dla-nowych-firm": "Leasing dla nowych firm",
  zwrotny: "Leasing zwrotny",
}
