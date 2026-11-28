// TRESC ROBOCZA - przed startem produkcyjnym do konsultacji z prawnikiem
// (rola posrednika, prezentacja raty "od", ubezpieczenia i rejestracja pojazdu).
// Pytania z home: true pokazuja sie tez na stronie glownej (max 6).

export type FaqBlock = { p: string } | { ul: string[] }
export type FaqLink = { label: string; href: string }
export type FaqItem = {
  id: string
  q: string
  blocks: FaqBlock[]
  links?: FaqLink[]
  home?: boolean
}
export type FaqGroup = { id: string; title: string; items: FaqItem[] }

export const FAQ_INTRO =
  "Dowiedz się, jak działa leasing i finansowanie dla przedsiębiorców z Fidens. Poznaj możliwości finansowania pojazdów, maszyn, urządzeń, pawilonów, domów modułowych oraz wyposażenia firmowego. Sprawdź, od czego zależy rata, jakie dokumenty są potrzebne i jak wygląda proces."

export const FAQ_DISCLAIMER =
  "Informacje w sekcji FAQ mają charakter ogólny i informacyjny. Nie stanowią oferty w rozumieniu art. 66 § 1 Kodeksu cywilnego ani indywidualnej porady prawnej, podatkowej lub księgowej. Dostępność finansowania i jego ostateczne warunki zależą od indywidualnej oceny i decyzji instytucji finansującej."

export const FAQ_GROUPS: FaqGroup[] = [
  {
    id: "informacje-ogolne",
    title: "Informacje ogólne",
    items: [
      {
        id: "czym-zajmuje-sie-fidens",
        q: "Czym zajmuje się Fidens?",
        home: true,
        blocks: [
          { p: "Fidens jest pośrednikiem leasingowym dla firm: pomagamy przedsiębiorcom uzyskać finansowanie samochodów osobowych i dostawczych, transportu ciężkiego, maszyn, urządzeń, pawilonów, domów modułowych oraz wyposażenia firmowego." },
          { p: "Nie jesteśmy bankiem ani firmą leasingową; umowę finansowania zawierasz z instytucją finansującą. Pomagamy dobrać formę i warunki do potrzeb Twojej firmy oraz prowadzimy Cię przez kolejne etapy." },
        ],
        links: [{ label: "Skontaktuj się z nami", href: "/kontakt" }],
      },
      {
        id: "finansowanie-dla-nowej-firmy",
        q: "Czy mogę uzyskać finansowanie, jeśli dopiero zakładam firmę?",
        blocks: [
          { p: "Tak, finansujemy także firmy na starcie. Dostępność i warunki zależą od rodzaju i wartości przedmiotu, sytuacji przedsiębiorcy oraz wymagań instytucji finansującej; w niektórych przypadkach wystarczy niska wpłata własna. Przy niektórych przedmiotach (np. pawilony) obowiązują dodatkowe wymagania dotyczące stażu." },
          { p: "Każde zapytanie analizujemy indywidualnie." },
        ],
        links: [{ label: "Zapytaj o finansowanie", href: "/kontakt" }],
      },
      {
        id: "sprzet-spoza-ogloszen",
        q: "Czy mogę sfinansować sprzęt, którego nie ma w ogłoszeniach Fidens?",
        home: true,
        blocks: [
          { p: "Tak. Nie ograniczamy się do ofert z naszej strony. Możesz ubiegać się o finansowanie pojazdu, maszyny, urządzenia lub wyposażenia od dostawcy, którego sam wybierzesz, a lista przedmiotów, które możemy sfinansować, jest szeroka." },
          { p: "Prześlij informacje o przedmiocie, a sprawdzimy możliwości." },
        ],
        links: [{ label: "Wyślij zapytanie", href: "/kontakt" }],
      },
      {
        id: "sprzet-uzywany",
        q: "Czy finansujecie sprzęt używany?",
        blocks: [
          { p: "Tak, finansowanie może obejmować przedmioty nowe i używane. Możliwość i warunki zależą od przedmiotu, jego stanu, wartości oraz wymagań instytucji finansującej." },
        ],
        links: [{ label: "Zapytaj o konkretny przedmiot", href: "/kontakt" }],
      },
    ],
  },
  {
    id: "leasing-i-raty",
    title: "Leasing, finansowanie i raty",
    items: [
      {
        id: "leasing-a-kredyt",
        q: "Czym jest leasing i czym różni się od kredytu?",
        blocks: [
          { p: "Leasing pozwala korzystać z pojazdu, maszyny lub urządzenia przez ustalony czas za opłaty przewidziane w umowie, najczęściej miesięczne raty. W standardowej umowie leasingu właścicielem przedmiotu pozostaje instytucja finansująca." },
          { p: "W kredycie otrzymujesz środki na zakup i spłacasz je wraz z odsetkami i ewentualnymi kosztami; przedmiot jest co do zasady Twój od początku." },
          { p: "Obie formy różnią się m.in. własnością przedmiotu, rozliczeniem kosztów i podatków oraz zakończeniem umowy. Wybór zależy od sytuacji Twojej firmy." },
        ],
      },
      {
        id: "wyszukiwarka-ogloszen-i-rat",
        q: "Jak działa wyszukiwarka ogłoszeń i rat na stronie Fidens?",
        blocks: [
          { p: "Wyszukiwarka pozwala przeglądać ogłoszenia z orientacyjną miesięczną ratą. Wyszukiwarka z ratą i wpłatą na stronie głównej dotyczy samochodów osobowych i dostawczych do 3,5 t; ciężarówki, maszyny i pawilony znajdziesz we wszystkich ogłoszeniach." },
          { p: "Suwak wpłaty własnej w wyszukiwarce sięga 200 000 zł, ale to tylko limit wyszukiwarki, a nie maksymalna wpłata przy finansowaniu. Orientacyjna rata jest liczona przy wpłacie do 45% ceny pojazdu (tak samo w kalkulatorze przy ogłoszeniu)." },
        ],
        links: [{ label: "Przeglądaj ogłoszenia", href: "/ogloszenia" }],
      },
      {
        id: "czy-rata-jest-ostateczna",
        q: "Czy rata podana w ogłoszeniu jest ostateczna?",
        home: true,
        blocks: [
          { p: "Nie. Rata „od” ma charakter orientacyjny i nie jest wiążącą ofertą. Jest liczona przy założeniach: okres 60 miesięcy, wpłata własna 20% i wykup w maksymalnej dopuszczalnej wysokości dla tego okresu. Przy ofertach z fakturą VAT 23% rata jest podana netto, a przy ofertach VAT-marża kalkulator pokazuje pożyczkę leasingową bez wykupu." },
          { p: "Ostateczna rata i warunki zależą od parametrów transakcji, indywidualnej oceny i decyzji instytucji finansującej. Aby poznać swoją ratę, poproś o kalkulację." },
        ],
        links: [{ label: "Poproś o kalkulację", href: "/kontakt" }],
      },
      {
        id: "inny-okres-finansowania",
        q: "Czy mogę wybrać inny okres niż 60 miesięcy?",
        blocks: [
          { p: "Tak. Dostępne okresy zależą od rodzaju przedmiotu (m.in. od stawki amortyzacji), jego wieku i wartości, formy finansowania oraz warunków instytucji finansującej, więc dla różnych grup przedmiotów są różne. W kalkulatorze na stronie możesz sprawdzić raty dla okresów od 24 do 72 miesięcy." },
        ],
        links: [{ label: "Zapytaj o okres finansowania", href: "/kontakt" }],
      },
      {
        id: "od-czego-zalezy-rata",
        q: "Od czego zależy wysokość miesięcznej raty?",
        blocks: [
          { p: "Wysokość raty zależy przede wszystkim od:" },
          {
            ul: [
              "wartości finansowanego przedmiotu,",
              "wysokości wpłaty własnej,",
              "okresu finansowania,",
              "wysokości wykupu (opłaty końcowej),",
              "kosztu finansowania,",
              "warunków ustalonych przez instytucję finansującą.",
            ],
          },
          { p: "Użyj kalkulatora przy ogłoszeniu, aby sprawdzić orientacyjną ratę." },
        ],
        links: [
          { label: "Zobacz ogłoszenia z kalkulatorem", href: "/ogloszenia" },
          { label: "Poproś o kalkulację", href: "/kontakt" },
        ],
      },
    ],
  },
  {
    id: "wplata-i-wykup",
    title: "Wpłata własna i wykup",
    items: [
      {
        id: "wplata-wlasna",
        q: "Czy leasing wymaga wpłaty własnej i jak wpływa na ratę?",
        home: true,
        blocks: [
          { p: "Wpłata własna to kwota płacona na początku finansowania (w leasingu często nazywana opłatą wstępną lub czynszem inicjalnym). Przy niezmienionych pozostałych parametrach wyższa wpłata zwykle oznacza niższą ratę." },
          { p: "W kalkulatorze możesz ustawić wpłatę w zakresie 0–45% wartości. Finansowanie bez wpłaty własnej jest możliwe w uzasadnionych przypadkach i zależy od przedmiotu, sytuacji firmy oraz warunków instytucji finansującej." },
        ],
        links: [{ label: "Zapytaj o wpłatę własną", href: "/kontakt" }],
      },
      {
        id: "wykup-i-oplata-koncowa",
        q: "Co to jest wykup i opłata końcowa?",
        blocks: [
          { p: "Wykup (opłata końcowa) to kwota płatna na zakończenie umowy, dzięki której przedmiot przechodzi na własność Twojej firmy. Im wyższy wykup, tym niższe raty w trakcie umowy, ale tym większa płatność na końcu." },
          { p: "W kalkulatorze wykup mieści się w przedziale zależnym od okresu: np. przy 60 miesiącach od 1% do 35% wartości, przy 24 miesiącach od 16% do 55%, przy 72 miesiącach od 1% do 30%." },
          { p: "Szczegóły wykupu i przeniesienia własności określa umowa z instytucją finansującą." },
        ],
      },
    ],
  },
  {
    id: "pojazdy-maszyny-wyposazenie",
    title: "Finansowanie pojazdów, maszyn i wyposażenia",
    items: [
      {
        id: "jakie-pojazdy",
        q: "Jakie pojazdy mogę sfinansować?",
        blocks: [
          { p: "Pomagamy w finansowaniu nowych i używanych: samochodów osobowych, dostawczych do 3,5 t, ciężarowych, ciągników siodłowych, przyczep i naczep oraz innych pojazdów wykorzystywanych w firmie. Możliwość finansowania zależy od rodzaju, wieku, wartości i warunków instytucji finansującej." },
        ],
        links: [
          { label: "Samochody osobowe i dostawcze", href: "/ogloszenia?kategoria=osobowe_dostawcze" },
          { label: "Transport ciężki", href: "/ogloszenia?kategoria=ciezki_transport" },
          { label: "Zapytaj o finansowanie", href: "/kontakt" },
        ],
      },
      {
        id: "maszyny-urzadzenia-wyposazenie",
        q: "Jakie maszyny, urządzenia i wyposażenie mogę wziąć w leasing?",
        blocks: [
          { p: "Finansowanie może obejmować m.in.:" },
          {
            ul: [
              "maszyny budowlane,",
              "maszyny produkcyjne i przemysłowe (w tym obrabiarki, np. CNC),",
              "maszyny rolnicze,",
              "urządzenia i sprzęt specjalistyczny,",
              "sprzęt medyczny,",
              "sprzęt informatyczny i oprogramowanie,",
              "wyposażenie biur, punktów handlowych i usługowych,",
              "inne środki trwałe i wyposażenie firmowe.",
            ],
          },
          { p: "To nie jest pełna lista: finansujemy także wiele innych przedmiotów. Jeśli nie widzisz swojego sprzętu, napisz do nas." },
        ],
        links: [
          { label: "Maszyny budowlane", href: "/ogloszenia?kategoria=maszyna" },
          { label: "Maszyny przemysłowe", href: "/ogloszenia?kategoria=maszyna_przemyslowa" },
          { label: "Wyślij zapytanie", href: "/kontakt" },
        ],
      },
      {
        id: "ubezpieczenie-i-rejestracja",
        q: "Jak wygląda ubezpieczenie i rejestracja pojazdu?",
        blocks: [
          { p: "Zakres wymaganego ubezpieczenia wynika z przepisów i warunków instytucji finansującej. Oprócz obowiązkowego OC umowa może wymagać dodatkowego ubezpieczenia, np. autocasco (AC). Informujemy o tych wymaganiach przed podpisaniem umowy." },
          { p: "Przy leasingu koordynujemy formalności rejestracyjne, dzięki czemu nie musisz jeździć do wydziału komunikacji. Przy pożyczce pojazd rejestrujesz na siebie, a my krok po kroku wyjaśniamy, co, kiedy i jak zrobić." },
        ],
        links: [{ label: "Zapytaj o formalności", href: "/kontakt" }],
      },
    ],
  },
  {
    id: "pawilony-i-domy-modulowe",
    title: "Pawilony i domy modułowe",
    items: [
      {
        id: "finansowanie-pawilonu",
        q: "Czy mogę sfinansować pawilon lub dom modułowy?",
        home: true,
        blocks: [
          { p: "Tak, pomagamy w finansowaniu obiektów modułowych przeznaczonych do działalności: pawilonów handlowych, biurowych, usługowych i gastronomicznych, domów modułowych, kontenerów oraz innych obiektów do celów biznesowych." },
          { p: "Podstawowe warunki w naszej ofercie:" },
          {
            ul: [
              "prowadzenie działalności gospodarczej co najmniej 12 miesięcy,",
              "obiekt nie jest trwale związany z gruntem (np. nie stoi na fundamencie, który czyni go częścią nieruchomości).",
            ],
          },
          { p: "Możliwość finansowania zależy też od konstrukcji, przeznaczenia, wartości obiektu i warunków instytucji finansującej." },
        ],
        links: [
          { label: "Zobacz pawilony i domy modułowe", href: "/pawilony" },
          { label: "Zapytaj o finansowanie", href: "/kontakt" },
        ],
      },
      {
        id: "pawilon-od-wybranego-producenta",
        q: "Czy mogę sfinansować pawilon od wybranego przez siebie producenta?",
        blocks: [
          { p: "Tak, nie musisz ograniczać się do obiektów z naszej strony. Prześlij informacje o obiekcie, producencie, wartości, konstrukcji i planowanym przeznaczeniu, a sprawdzimy możliwości." },
        ],
        links: [{ label: "Wyślij zapytanie", href: "/kontakt" }],
      },
    ],
  },
  {
    id: "formalnosci-i-proces",
    title: "Formalności i proces",
    items: [
      {
        id: "jak-wyglada-proces",
        q: "Jak wygląda proces ubiegania się o finansowanie?",
        home: true,
        blocks: [
          { p: "Wybierz ogłoszenie lub prześlij informacje o przedmiocie. Następnie pomagamy przygotować kalkulację i wniosek, przejść formalności, uzyskać decyzję instytucji finansującej i zawrzeć umowę. Po podpisaniu umowy nie zostajesz sam: prowadzimy Cię przez kolejne kroki, w tym rejestrację pojazdu, i wyjaśniamy, co, kiedy i jak zrobić." },
          { p: "Dbamy o to, by Twoje zaangażowanie ograniczyć do niezbędnego minimum." },
        ],
        links: [
          { label: "Przeglądaj ogłoszenia", href: "/ogloszenia" },
          { label: "Skontaktuj się z nami", href: "/kontakt" },
        ],
      },
      {
        id: "ile-trwa-proces",
        q: "Ile trwa uzyskanie finansowania?",
        blocks: [
          { p: "Działamy sprawnie: po otrzymaniu zapytania przygotowujemy kalkulację i składamy wniosek bez zbędnej zwłoki. Czas decyzji zależy od rodzaju i wartości przedmiotu, sytuacji firmy, kompletności dokumentów i procedur instytucji finansującej." },
        ],
        links: [{ label: "Wyślij zapytanie", href: "/kontakt" }],
      },
      {
        id: "jakie-dokumenty",
        q: "Jakie dokumenty są potrzebne do uzyskania finansowania?",
        blocks: [
          { p: "Na start zwykle wystarczy NIP firmy oraz informacje o przedmiocie i jego wartości. Następnie wnioski są podpisywane lub potwierdzane (np. elektronicznie albo kodem SMS)." },
          { p: "Dalszy zakres zależy od rodzaju finansowania, wartości i rodzaju przedmiotu, sytuacji finansowej oraz formy prawnej (JDG, spółka cywilna, sp. z o.o. itd.). Po analizie zapytania powiemy Ci, co będzie potrzebne w Twoim przypadku." },
        ],
        links: [{ label: "Zapytaj, co będzie potrzebne", href: "/kontakt" }],
      },
      {
        id: "wlasnosc-przedmiotu",
        q: "Kto jest właścicielem przedmiotu w trakcie umowy?",
        blocks: [
          { p: "W standardowym leasingu właścicielem pozostaje instytucja finansująca, a Twoja firma korzysta z przedmiotu na zasadach z umowy. Po zakończeniu możesz go nabyć, jeśli umowa przewiduje wykup i spełnisz jej warunki." },
          { p: "W pożyczce leasingowej oraz w kredycie zasady własności mogą być inne i wynikają z umowy." },
        ],
      },
    ],
  },
]

export const FAQ_ALL: FaqItem[] = FAQ_GROUPS.flatMap((g) => g.items)
export const FAQ_HOME: FaqItem[] = FAQ_ALL.filter((i) => i.home)

export function faqAnswerText(item: FaqItem): string {
  return item.blocks
    .map((b) => ("p" in b ? b.p : b.ul.join(" ")))
    .join(" ")
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: faqAnswerText(item) },
    })),
  }
}
