// TRESC ROBOCZA poradnikow - do akceptacji prawnika przed startem.
// Zasady: wlasne slowa i przyklady, bez obietnic, bez limitow konkretnych instytucji, bez porad podatkowych.

export type GuideSection = { h2: string; p?: string[]; ul?: string[] }

export type Guide = {
  slug: string
  title: string // H1
  metaTitle: string // bez " | Fidens"
  metaDescription: string
  lead: string
  updated: string // ISO
  leasingSlug: string // powiazana strona /leasing/{slug}
  sections: GuideSection[]
  faqIds: string[]
}

export const GUIDES: Guide[] = [
  {
    slug: "nowa-firma-jak-przygotowac-zapytanie-o-leasing",
    title: "Nowa firma i leasing: jak przygotować zapytanie",
    metaTitle: "Nowa firma i leasing – jak przygotować zapytanie",
    metaDescription:
      "Czy firma na starcie może dostać leasing? Wyjaśniamy, co bierze pod uwagę instytucja finansująca, jaki wpływ ma wpłata własna i jak przygotować zapytanie.",
    lead:
      "Zakładasz firmę i potrzebujesz samochodu, maszyny albo innego sprzętu do pracy? To częsta sytuacja. Poniżej wyjaśniamy, co zwykle wpływa na decyzję o finansowaniu i jak przygotować się do zapytania.",
    updated: "2026-12-09",
    leasingSlug: "dla-nowych-firm",
    sections: [
      {
        h2: "Czy nowa firma może skorzystać z leasingu",
        p: [
          "Tak, finansowanie jest możliwe także na początku działalności, ale nie w każdym przypadku i nie na każdych warunkach. Decyzję podejmuje instytucja finansująca po indywidualnej ocenie zapytania, dlatego nie da się z góry obiecać wyniku.",
          "Dla firmy na starcie leasing bywa atrakcyjny, bo pozwala zacząć pracę ze sprzętem bez wydawania od razu pełnej kwoty zakupu.",
        ],
      },
      {
        h2: "Co zwykle wpływa na decyzję",
        ul: [
          "rodzaj i wartość przedmiotu – inaczej ocenia się samochód osobowy, a inaczej drogą maszynę czy obiekt modułowy,",
          "wpłata własna – wyższa wpłata zmniejsza kwotę finansowania i zwykle poprawia sytuację w ocenie,",
          "forma i staż działalności – przy niektórych przedmiotach obowiązują dodatkowe wymagania dotyczące czasu prowadzenia firmy,",
          "sytuacja finansowa przedsiębiorcy i dane, które instytucja jest w stanie zweryfikować,",
          "przeznaczenie sprzętu – im wyraźniej wynika z niego związek z działalnością, tym łatwiej ocenić zapytanie.",
        ],
      },
      {
        h2: "Jak przygotować zapytanie",
        p: ["Przed wysłaniem zapytania warto mieć pod ręką poniższe informacje. Pełny zakres dokumentów podpowiemy po wysłaniu zapytania."],
        ul: [
          "dane firmy lub informację o jej założeniu (forma działalności, data rozpoczęcia),",
          "dokładny opis przedmiotu: marka, model, rok, cena, sprzedawca,",
          "orientacyjną wysokość wpłaty własnej, jeśli ją planujesz,",
          "informację, jak sprzęt będzie wykorzystywany w firmie.",
        ],
      },
      {
        h2: "Najczęstsze błędy",
        ul: [
          "wysyłanie zapytań do wielu instytucji naraz bez uporządkowania danych – różne wersje informacji utrudniają ocenę,",
          "wybór przedmiotu bez sprawdzenia, czy da się go sfinansować, zanim podpiszesz umowę ze sprzedawcą,",
          "zbyt optymistyczne założenia co do raty. Rata zależy od wartości, wpłaty, okresu i wykupu, więc warto policzyć kilka wariantów.",
        ],
      },
      {
        h2: "Co dalej",
        p: [
          "Jeśli wiesz, jaki sprzęt Cię interesuje, wybierz go z naszych ofert albo opisz własny. Sprawdzimy możliwości jego finansowania. Ostateczne warunki zależą od indywidualnej oceny instytucji finansującej.",
        ],
      },
    ],
    faqIds: ["finansowanie-dla-nowej-firmy", "jakie-dokumenty", "wplata-wlasna"],
  },
  {
    slug: "pawilon-wymagania-i-dokumenty-do-leasingu",
    title: "Leasing pawilonu i domu modułowego: wymagania i dokumenty",
    metaTitle: "Pawilon w leasingu – wymagania i dokumenty",
    metaDescription:
      "Jak sfinansować pawilon handlowy, biurowy lub dom modułowy dla firmy? Warunki, dokumenty i różnice w porównaniu z leasingiem pojazdu.",
    lead:
      "Pawilon handlowy, biuro czy lokal gastronomiczny nie musi oznaczać jednorazowego wydatku. Poniżej wyjaśniamy, czym finansowanie obiektu modułowego różni się od leasingu pojazdu i na co zwrócić uwagę.",
    updated: "2026-12-09",
    leasingSlug: "pawilony",
    sections: [
      {
        h2: "Jakie obiekty można sfinansować",
        p: [
          "Mówimy o obiektach modułowych przeznaczonych do działalności gospodarczej: pawilonach handlowych, usługowych, biurowych i gastronomicznych, domach modułowych używanych w firmie oraz kontenerach. Wybór nie ogranicza się do ofert z naszej strony – możesz zapytać o obiekt od wybranego przez siebie producenta.",
        ],
      },
      {
        h2: "Czym różni się od leasingu samochodu",
        p: [
          "Obiekt nie jest pojazdem, więc ocena opiera się na innych kryteriach: konstrukcji, przeznaczeniu, wartości i sposobie posadowienia. Kluczowe jest to, czy obiekt jest trwale związany z gruntem – w naszej ofercie finansujemy obiekty, które nie są z nim trwale związane (np. nie stoją na fundamencie czyniącym je częścią nieruchomości).",
          "Dodatkowo w naszej ofercie obowiązuje wymóg prowadzenia działalności gospodarczej co najmniej 12 miesięcy. To inaczej niż przy części pojazdów, gdzie firmy na starcie mają szersze możliwości.",
        ],
      },
      {
        h2: "Co przygotować",
        ul: [
          "opis obiektu: producent, wymiary, konstrukcja, przeznaczenie, cena,",
          "informacje o sposobie posadowienia (bez trwałego związania z gruntem),",
          "dane firmy i informację o stażu działalności,",
          "orientacyjną wysokość wpłaty własnej.",
        ],
      },
      {
        h2: "Rata i warunki",
        p: [
          "Na ratę wpływają wartość obiektu, wpłata własna, okres finansowania i wykup. Warunki zależą od indywidualnej oceny instytucji finansującej, dlatego dokładne wartości poznasz po rozpatrzeniu zapytania.",
        ],
      },
      {
        h2: "Formalności poza finansowaniem",
        p: [
          "Finansowanie nie zastępuje innych obowiązków związanych z ustawieniem obiektu, np. kwestii lokalizacyjnych czy zgód. Zakres wymogów zależy od rodzaju obiektu i miejsca, więc przed zakupem warto sprawdzić je u producenta i w urzędzie.",
        ],
      },
    ],
    faqIds: ["finansowanie-pawilonu", "pawilon-od-wybranego-producenta", "jakie-dokumenty"],
  },
]

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug)
}
