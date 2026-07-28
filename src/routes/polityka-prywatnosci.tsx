import { createFileRoute } from "@tanstack/react-router";

import { LegalList, LegalPage, LegalSection } from "@/components/legal-page";

const TITLE = "Polityka Prywatności – TaniecWObłokach";
const DESCRIPTION =
  "Polityka prywatności sklepu TaniecWObłokach — zasady przetwarzania danych osobowych Klientów zamawiających zestawy suchego lodu na wesele.";

export const Route = createFileRoute("/polityka-prywatnosci")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:url", content: "https://taniecwoblokach.pl/polityka-prywatnosci" },
    ],
    links: [{ rel: "canonical", href: "https://taniecwoblokach.pl/polityka-prywatnosci" }],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <LegalPage>
      <span className="divider-gold inline-block">Prywatność</span>
      <h1 className="mt-5 text-3xl leading-tight tracking-tight text-foreground sm:text-4xl">
        Polityka <span className="font-serif italic text-primary">Prywatności</span>
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">Ostatnia aktualizacja: 28 lipca 2026</p>

      <div className="mt-10 space-y-10 text-sm leading-relaxed text-foreground/90">
        <LegalSection title="§1. Administrator danych">
          <p>
            Administratorem danych osobowych przetwarzanych w związku z korzystaniem ze sklepu
            taniecwoblokach.pl jest{" "}
            <strong className="text-foreground">
              LUCODE, NIP: 9372776457, z siedzibą pod adresem: ul. Żywiecka 334, 43-300
              Bielsko-Biała
            </strong>{" "}
            (dalej: „Administrator").
          </p>
          <p>
            Kontakt w sprawach związanych z ochroną danych osobowych możliwy jest pod adresem e-mail{" "}
            <a href="mailto:lodywdomu.kontakt@gmail.com" className="text-primary hover:underline">
              lodywdomu.kontakt@gmail.com
            </a>{" "}
            oraz telefonicznie pod numerem +48 798 767 199.
          </p>
        </LegalSection>

        <LegalSection title="§2. Jakie dane przetwarzamy">
          <p>
            W związku ze złożeniem Zamówienia, za pośrednictwem operatora płatności Stripe,
            Administrator otrzymuje i przetwarza:
          </p>
          <LegalList
            items={[
              "imię i nazwisko oraz adres dostawy,",
              "adres e-mail i numer telefonu,",
              "informacje dotyczące Zamówienia — wybrany zestaw, data wydarzenia, kwota i status płatności.",
            ]}
          />
          <p>
            Serwer, na którym utrzymywana jest strona, przetwarza również w sposób automatyczny
            podstawowe dane techniczne (adres IP, typ przeglądarki, znaczniki czasu żądań) w
            zakresie niezbędnym do zapewnienia bezpieczeństwa i poprawnego działania strony.
          </p>
          <p>
            Administrator nie przechowuje danych karty płatniczej — obsługą płatności zajmuje się
            wyłącznie Stripe, zgodnie z jego własną polityką prywatności.
          </p>
        </LegalSection>

        <LegalSection title="§3. Cele i podstawy prawne przetwarzania">
          <LegalList
            items={[
              "realizacja Zamówienia i umowy sprzedaży — art. 6 ust. 1 lit. b RODO,",
              "wypełnienie obowiązków prawnych, w tym podatkowo-księgowych — art. 6 ust. 1 lit. c RODO,",
              "kontakt w sprawie doboru bezpiecznego terminu wysyłki i obsługa reklamacji — prawnie uzasadniony interes Administratora, art. 6 ust. 1 lit. f RODO,",
              "działania marketingowe — wyłącznie na podstawie odrębnie udzielonej zgody, art. 6 ust. 1 lit. a RODO.",
            ]}
          />
        </LegalSection>

        <LegalSection title="§4. Odbiorcy danych">
          <p>Dane osobowe mogą być udostępniane następującym kategoriom odbiorców:</p>
          <LegalList
            items={[
              "Stripe — operator obsługujący płatność online,",
              "firma kurierska realizująca dostawę Zestawu,",
              "dostawca hostingu oraz poczty e-mail obsługującej korespondencję ze Sklepem,",
              "Google Fonts (Google LLC) — w zakresie niezbędnym do wczytania czcionek strony (adres IP przeglądarki).",
            ]}
          />
        </LegalSection>

        <LegalSection title="§5. Przekazywanie danych poza EOG">
          <p>
            Część odbiorców wskazanych w §4 (m.in. Stripe, Google) może przetwarzać dane na
            serwerach zlokalizowanych poza Europejskim Obszarem Gospodarczym. W takich przypadkach
            przekazanie danych odbywa się w oparciu o mechanizmy zapewniające odpowiedni stopień
            ochrony, w szczególności standardowe klauzule umowne zatwierdzone przez Komisję
            Europejską.
          </p>
        </LegalSection>

        <LegalSection title="§6. Okres przechowywania danych">
          <p>
            Dane związane z Zamówieniem przechowywane są przez okres wymagany przepisami prawa
            podatkowego i rachunkowego (co do zasady 5 lat, licząc od końca roku, w którym upłynął
            termin płatności podatku). Korespondencja e-mail przechowywana jest do czasu
            przedawnienia ewentualnych roszczeń lub do momentu zgłoszenia żądania jej usunięcia,
            jeśli nie stoi to w sprzeczności z obowiązkami prawnymi Administratora.
          </p>
        </LegalSection>

        <LegalSection title="§7. Prawa osoby, której dane dotyczą">
          <p>W związku z przetwarzaniem danych osobowych przysługuje Państwu prawo do:</p>
          <LegalList
            items={[
              "dostępu do swoich danych oraz otrzymania ich kopii,",
              "sprostowania (poprawiania) danych,",
              "usunięcia danych, w zakresie w jakim nie stoi to w sprzeczności z obowiązkami prawnymi Administratora,",
              "ograniczenia przetwarzania danych,",
              "przenoszenia danych,",
              "wniesienia sprzeciwu wobec przetwarzania opartego na prawnie uzasadnionym interesie,",
              "cofnięcia zgody w dowolnym momencie, bez wpływu na zgodność z prawem przetwarzania dokonanego przed jej cofnięciem,",
              "wniesienia skargi do Prezesa Urzędu Ochrony Danych Osobowych.",
            ]}
          />
        </LegalSection>

        <LegalSection title="§8. Pliki cookies">
          <p>
            Strona nie wykorzystuje plików cookies ani podobnych technologii do celów analitycznych,
            reklamowych czy śledzenia użytkowników. Wykorzystywane są wyłącznie technologie
            niezbędne do poprawnego wyświetlenia i działania strony w przeglądarce.
          </p>
        </LegalSection>

        <LegalSection title="§9. Bezpieczeństwo danych">
          <p>
            Administrator stosuje odpowiednie środki techniczne i organizacyjne zapewniające
            bezpieczeństwo przetwarzanych danych osobowych, adekwatne do zidentyfikowanego ryzyka, w
            tym szyfrowane połączenie (HTTPS) oraz ograniczenie dostępu do danych do osób
            upoważnionych.
          </p>
        </LegalSection>

        <LegalSection title="§10. Kontakt i zmiany polityki">
          <p>
            W sprawach dotyczących niniejszej Polityki Prywatności prosimy o kontakt pod adresem
            e-mail lodywdomu.kontakt@gmail.com. Polityka może być okresowo aktualizowana, w
            szczególności w związku ze zmianą przepisów prawa lub sposobu funkcjonowania Sklepu —
            aktualna wersja publikowana jest zawsze pod niniejszym adresem.
          </p>
        </LegalSection>
      </div>
    </LegalPage>
  );
}
