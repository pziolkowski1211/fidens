import Navbar from "../components/Navbar";

export const metadata = {
  title: "Polityka prywatnosci | Fidens.pl",
  description: "Polityka prywatnosci serwisu Fidens.pl - zasady przetwarzania danych osobowych.",
};

function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <span style={{ backgroundColor: "#FFF3B0", padding: "0 4px", borderRadius: "3px", fontWeight: 600 }}>
      {children}
    </span>
  );
}

export default function PolitykaPage() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: "#f8f9fb" }}>
      <Navbar />

      <section className="max-w-3xl mx-auto px-4 py-16">
        <h1 className="text-3xl md:text-4xl font-bold mb-10 text-center" style={{ color: "#1B2A4A" }}>
          Polityka prywatności
        </h1>

        <div className="prose max-w-none" style={{ color: "#374151" }}>
          <h2 className="text-xl font-bold mt-8 mb-3" style={{ color: "#1B2A4A" }}>§1 Administrator danych</h2>
          <p>
            Administratorem danych osobowych zbieranych za pośrednictwem Serwisu fidens.pl jest{" "}
            CAPITAL LEASE spółka z ograniczoną odpowiedzialnością z siedzibą w Warszawie, ul. Rumiankowa 11A/2, 05-077 Warszawa, NIP: 5252830790, KRS: 0000852868.
            Kontakt w sprawach danych osobowych: biuro@fidens.pl.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-3" style={{ color: "#1B2A4A" }}>§2 Jakie dane zbieramy</h2>
          <p>Za pośrednictwem formularza kontaktowego zbieramy wyłącznie:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>imię i nazwisko,</li>
            <li>NIP,</li>
            <li>numer telefonu,</li>
            <li>adres e-mail,</li>
            <li>dobrowolną informację, skąd Użytkownik dowiedział się o Fidens (lista wyboru), oraz — jeśli Użytkownik wszedł do formularza z linku kampanijnego — nazwę źródła i kampanii zawartą w adresie tej strony (parametry utm). Fidens nie zapisuje tych parametrów na urządzeniu Użytkownika.</li>
          </ul>
          <p>
            Fidens <strong>nie zbiera</strong> danych wrażliwych (np. numeru PESEL, numeru dowodu osobistego, danych
            finansowych, danych współmałżonka). Dane te, jeśli są wymagane do złożenia wniosku o finansowanie,
            przekazywane są bezpośrednio bankowi lub instytucji leasingowej, zgodnie z ich własnymi zasadami przetwarzania danych.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-3" style={{ color: "#1B2A4A" }}>§3 Cel i podstawa prawna przetwarzania</h2>
          <p>Dane przetwarzane są w celu:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>udzielenia odpowiedzi na Zapytanie i przedstawienia informacji o możliwościach finansowania — podstawa prawna: art. 6 ust. 1 lit.b RODO (działania podejmowane przed zawarciem umowy, na żądanie osoby, której dane dotyczą),</li>
            <li>kontaktu zwrotnego oraz obsługi zgłoszenia — podstawa prawna: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes administratora),</li>
            <li>oceny, które kanały komunikacji docierają do klientów (informacja, skąd Użytkownik dowiedział się o Fidens) — podstawa prawna: art. 6 ust. 1 lit. f RODO (prawnie uzasadniony interes administratora).</li>
          </ul>

          <h2 className="text-xl font-bold mt-8 mb-3" style={{ color: "#1B2A4A" }}>§4 Odbiorcy danych</h2>
          <p>Dane mogą być przekazywane:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>bankom i instytucjom leasingowym, z którymi Fidens współpracuje — w celu realizacji Zapytania o finansowanie,</li>
            <li>dostawcom usług technicznych obsługujących Serwis (hosting, baza danych, wysyłka e-maili) — działającym jako podmioty przetwarzające na zlecenie Fidens.</li>
          </ul>

          <h2 className="text-xl font-bold mt-8 mb-3" style={{ color: "#1B2A4A" }}>§5 Okres przechowywania danych</h2>
          <p>Dane przechowywane są przez okres niezbędny do obsługi Zapytania, a następnie przez okres wynikający z przepisów prawa (np. przedawnienia roszczeń) lub do momentu wniesienia sprzeciwu.</p>

          <h2 className="text-xl font-bold mt-8 mb-3" style={{ color: "#1B2A4A" }}>§6 Prawa osoby, której dane dotyczą</h2>
          <p>
            Przysługuje Ci prawo do: dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania,
            przenoszenia danych oraz wniesienia sprzeciwu wobec przetwarzania. Przysługuje Ci również prawo wniesienia
            skargi do Prezesa Urzędu Ochrony Danych Osobowych.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-3" style={{ color: "#1B2A4A" }}>§7 Pliki cookies</h2>
          <p>
            Serwis wykorzystuje wyłącznie pliki cookies niezbędne do jego prawidłowego działania (np. utrzymanie sesji
            w panelu administracyjnym). Serwis <strong>nie wykorzystuje</strong> plików cookies analitycznych ani reklamowych.
          </p>
          <p>
            Do zliczania odwiedzin Serwis korzysta z narzędzia Vercel Web Analytics, które działa bez plików cookies
            i bez zapisywania identyfikatorów na urządzeniu Użytkownika. Narzędzie dostarcza zbiorcze statystyki
            (np. liczba odsłon, odwiedzane podstrony, kraj, rodzaj przeglądarki i urządzenia, strona, z której
            Użytkownik przechodzi do Serwisu) i nie służy do identyfikowania poszczególnych osób ani do reklamy.
          </p>
          <p className="italic">
            W przypadku wdrożenia w przyszłości narzędzi wykorzystujących pliki cookies lub podobne technologie
            (np. Google Analytics, Meta Pixel), niniejsza Polityka zostanie zaktualizowana, a zgoda Użytkownika
            zostanie pobrana przed uruchomieniem tych narzędzi, zgodnie z obowiązującymi przepisami.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-3" style={{ color: "#1B2A4A" }}>§8 Zgoda marketingowa</h2>
          <p>
            Niezależnie od obsługi Zapytania, Użytkownik może odrębnie wyrazić zgodę na otrzymywanie od Fidens
            informacji marketingowych (np. o ofertach leasingowych, promocjach i nowościach w Serwisie) drogą
            elektroniczną (e-mail) lub telefoniczną.
          </p>
          <p>
            Podstawą prawną przetwarzania danych w tym celu jest zgoda Użytkownika (art. 6 ust. 1 lit. a RODO w
            związku z art. 10 ustawy o świadczeniu usług drogą elektroniczną oraz art. 172 ustawy Prawo
            telekomunikacyjne).
          </p>
          <p>
            Wyrażenie zgody marketingowej jest całkowicie dobrowolne i niezależne od możliwości skorzystania z
            pozostałych usług Serwisu — jej brak nie wpływa na możliwość złożenia Zapytania o finansowanie.
          </p>
          <p>
            Zgodę można wycofać w dowolnym momencie, bez wpływu na zgodność z prawem przetwarzania dokonanego przed
            jej wycofaniem — np. poprzez kliknięcie linku rezygnacji w otrzymanej wiadomości e-mail lub wysyłając
            wiadomość na adres biuro@fidens.pl.
          </p>
          <p>
            Dane przetwarzane w celach marketingowych (adres e-mail, numer telefonu) przechowywane są do czasu
            wycofania zgody.
          </p>
          <p>
            Zgodę można wyrazić również bez składania Zapytania, zapisując się na powiadomienia o ofertach w
            formularzu w stopce Serwisu. Podanie adresu e-mail jest wtedy jedynym wymaganym działaniem. Dla celów
            wykazania zgody Fidens zapisuje adres e-mail, datę i źródło zapisu, treść oświadczenia, adres IP oraz
            dane przeglądarki. Wiadomości wysyłane są za pośrednictwem dostawcy usługi e-mail (Resend), który
            przetwarza dane jako podmiot przetwarzający.
          </p>

          <h2 className="text-xl font-bold mt-8 mb-3" style={{ color: "#1B2A4A" }}>§9 Bezpieczeństwo danych</h2>
          <p>Fidens stosuje odpowiednie środki techniczne i organizacyjne w celu ochrony danych osobowych przed nieuprawnionym dostępem, utratą lub zniszczeniem.</p>

          <h2 className="text-xl font-bold mt-8 mb-3" style={{ color: "#1B2A4A" }}>§10 Zmiany Polityki</h2>
          <p>
            Fidens zastrzega sobie prawo do zmiany niniejszej Polityki Prywatności. Aktualna wersja zawsze dostępna
            jest pod adresem fidens.pl/polityka.
          </p>
          <p>Polityka obowiązuje od dnia <Placeholder>[DATA]</Placeholder>.</p>
        </div>
      </section>

      <footer className="px-4 sm:px-6 py-8 sm:py-10" style={{ backgroundColor: "#1B2A4A" }}>
        <div className="max-w-[1100px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bold tracking-widest" style={{ color: "#F0A500" }}>FIDENS</div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
            <a href="/o-nas" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>O nas</a>
            <a href="/leasing" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Leasing</a>
            <a href="/kontakt" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Kontakt</a>
            <a href="/regulamin" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Regulamin</a>
            <a href="/polityka" className="text-[13px]" style={{ color: "rgba(255,255,255,0.7)" }}>Polityka prywatności</a>
          </div>
          <div className="text-xs text-center" style={{ color: "rgba(255,255,255,0.65)" }}>
            (c) 2026 Fidens. Wszelkie prawa zastrzeżone.
          </div>
        </div>
      </footer>
    </main>
  );
}