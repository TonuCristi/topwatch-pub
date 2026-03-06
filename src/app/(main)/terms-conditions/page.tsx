import Breadcrump from "@/components/common/Breadcrump";
import CustomLink from "@/components/common/CustomLink";

export const metadata = {
  title: "Condiți comerciale - TopWatch.md",
  description: "Citește termenii și condițiile de utilizare ale TopWatch.md.",
  alternates: {
    canonical: "https://www.topwatch.md/terms-conditions",
  },
  keywords: ["termeni", "condiții", "TopWatch.md", "regulament"],
};

export default async function TermsConditionsPage() {
  return (
    <div className="min-h-dvh px-4 sm:px-8 2xl:px-0 pb-8">
      <div className="mb-8">
        <Breadcrump />
      </div>

      <div className="w-full md:w-2xl md:mx-auto">
        <h1 className="font-bold text-xl sm:text-2xl uppercase mb-2">
          CONDIȚII COMERCIALE
        </h1>

        <CustomLink variant="empty" href="/" className="font-semibold mb-2">
          topwatch.md
        </CustomLink>

        <p className="mb-8 pb-8 border-b border-zinc-300">
          Ultima actualizare: 14/02/2026
        </p>

        <div className="flex flex-col gap-8 divide-y divide-zinc-300">
          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">
              1. Dispoziții generale
            </h2>

            <p className="leading-6 mb-4">
              Prezentele Condiții Comerciale reglementează relația dintre
              <strong> topwatch.md</strong> și orice persoană care plasează o
              comandă pe site.
            </p>

            <p className="leading-6">
              Prin plasarea unei comenzi, clientul confirmă că a citit și
              acceptă integral aceste condiții.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">2. Produse</h2>

            <p className="leading-6 mb-4">
              <strong>topwatch.md</strong> comercializează ceasuri și accesorii.
            </p>

            <p className="leading-6">
              Imaginile produselor au caracter informativ. Pot exista diferențe
              minore de culoare sau detalii față de produsul real.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">3. Prețuri</h2>

            <ul className="list-disc pl-6 flex flex-col gap-1">
              <li>Toate prețurile sunt afișate în lei moldovenești (MDL)</li>
              <li>
                Ne rezervăm dreptul de a modifica prețurile fără notificare
                prealabilă
              </li>
              <li>
                Prețul aplicabil este cel afișat la momentul plasării comenzii
              </li>
            </ul>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">4. Plasarea comenzii</h2>

            <p className="font-medium mb-2">Comanda poate fi plasată:</p>
            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>Prin cont de utilizator</li>
              <li>Fără cont, prin completarea formularului de comandă</li>
            </ul>

            <p className="font-medium mb-2">După plasarea comenzii:</p>
            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>Clientul poate fi contactat pentru confirmare</li>
              <li>Comanda devine validă după confirmare</li>
            </ul>

            <p className="leading-6">
              Ne rezervăm dreptul de a refuza o comandă în cazuri justificate
              (date incomplete, suspiciuni de fraudă, indisponibilitate produs
              etc.).
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">
              5. Modalități de plată
            </h2>

            <p className="font-medium mb-2">
              Sunt acceptate următoarele metode de plată:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>Plata online cu card bancar</li>
              <li>Apple Pay</li>
              <li>Transfer bancar</li>
              <li>Plata ramburs (la livrare)</li>
            </ul>

            <p className="leading-6 mb-4">
              Plățile online sunt procesate prin intermediul unui operator
              securizat de plăți. Datele cardului nu sunt stocate pe site-ul
              <strong> topwatch.md</strong>.
            </p>

            <p className="leading-6 mb-4">
              În cazul transferului bancar, comanda va fi procesată după
              confirmarea încasării sumei în contul indicat.
            </p>

            <p className="leading-6">
              În cazul plății ramburs, suma se achită integral la momentul
              livrării produsului.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">6. Livrare</h2>

            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>
                Livrarea se efectuează exclusiv pe teritoriul Republicii Moldova
              </li>
              <li>Produsele sunt livrate prin serviciul propriu de curierat</li>
              <li>
                Termen estimativ: 1–3 zile lucrătoare, dacă nu este specificat
                altfel
              </li>
            </ul>

            <p className="leading-6">
              Clientul este responsabil pentru furnizarea corectă și completă a
              adresei de livrare.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">7. Dreptul de retur</h2>

            <p className="leading-6 mb-4">
              Clientul are dreptul să returneze produsul în termen de 14 zile
              calendaristice de la primire, cu respectarea următoarelor
              condiții:
            </p>

            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>Produsul să fie în stare nouă</li>
              <li>Fără urme de utilizare</li>
              <li>În ambalajul original</li>
              <li>Cu toate accesoriile și documentele incluse</li>
            </ul>

            <p className="leading-6">
              Costurile de retur sunt suportate de client. Suma achitată va fi
              restituită după verificarea produsului returnat.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">8. Garanție</h2>

            <p className="leading-6 mb-4">
              Produsele comercializate beneficiază de o garanție de 24 de luni
              (2 ani) de la data achiziției.
            </p>

            <p className="font-medium mb-2">Garanția acoperă:</p>
            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>Defectele de fabricație</li>
            </ul>

            <p className="font-medium mb-2">Garanția nu acoperă:</p>
            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>Uzura normală</li>
              <li>Deteriorări cauzate de utilizare necorespunzătoare</li>
              <li>Lovituri sau șocuri mecanice</li>
              <li>Contact cu apă pentru modelele nerezistente</li>
              <li>Intervenții neautorizate</li>
            </ul>

            <p className="leading-6">
              În cazul unui defect acoperit de garanție, produsul va fi reparat
              sau înlocuit, după evaluare.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">9. Răspundere</h2>

            <p className="font-medium mb-2">
              <strong>topwatch.md</strong> nu poate fi responsabil pentru:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-1">
              <li>Întârzieri cauzate de factori externi</li>
              <li>Utilizarea necorespunzătoare a produselor</li>
              <li>Introducerea eronată a datelor de către client</li>
            </ul>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">10. Litigii</h2>

            <p className="leading-6">
              Orice dispută va fi soluționată pe cale amiabilă. În cazul în care
              acest lucru nu este posibil, litigiile vor fi soluționate conform
              legislației Republicii Moldova.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
