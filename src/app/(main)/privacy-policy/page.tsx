import Breadcrump from "@/components/common/Breadcrump";
import CustomLink from "@/components/common/CustomLink";

export const metadata = {
  title: "Politica de confidențialitate - TopWatch.md",
  description: "Află cum protejăm datele tale personale pe TopWatch.md.",
  alternates: {
    canonical: "https://www.topwatch.md/privacy-policy",
  },
  keywords: ["confidențialitate", "date personale", "TopWatch.md"],
};

const contactLinks = [
  {
    href: "tel:+37360189078",
    label: "+373 (60) 189078",
  },
  {
    href: "mailto:info@example.com",
    label: "info@example.com",
  },
];

export default async function PrivacyPolicyPage() {
  return (
    <div className="min-h-dvh px-4 sm:px-8 2xl:px-0 pb-8">
      <div className="mb-8">
        <Breadcrump />
      </div>

      <div className="w-full md:w-2xl md:mx-auto">
        <h1 className="font-bold text-xl sm:text-2xl uppercase mb-2">
          Politica de confidențialitate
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
              1. Informații generale
            </h2>

            <p className="leading-6 mb-4">
              Prezenta Politică de Confidențialitate descrie modul în care
              site-ul
              <strong> topwatch.md</strong> colectează, utilizează și protejează
              datele cu caracter personal ale utilizatorilor și clienților.
            </p>

            <p className="leading-6 mb-4">
              Prin utilizarea site-ului și plasarea unei comenzi, confirmi că ai
              citit și ai înțeles această politică.
            </p>

            <p className="font-medium mb-2">Date de contact:</p>
            <ul className="list-disc pl-6 flex flex-col gap-1">
              {contactLinks.map((link) => (
                <li key={link.href}>
                  <CustomLink
                    href={link.href}
                    variant="empty"
                    className="text-nowrap"
                  >
                    {link.label}
                  </CustomLink>
                </li>
              ))}
            </ul>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">2. Ce date colectăm</h2>

            <p className="font-medium mb-2">
              A. Date furnizate direct de utilizator:
            </p>
            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>Nume și prenume</li>
              <li>Număr de telefon</li>
              <li>Adresă email</li>
              <li>Adresă de livrare</li>
              <li>Parolă (criptată) pentru contul de utilizator</li>
              <li>Informații introduse în formularul de comandă</li>
            </ul>

            <p className="font-medium mb-2">B. Date colectate automat:</p>
            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>Adresă IP</li>
              <li>Tip browser și dispozitiv</li>
              <li>Date privind accesarea site-ului</li>
              <li>Cookie-uri</li>
            </ul>

            <p className="font-semibold mb-4">
              ⚠️ Nu colectăm și nu stocăm datele cardului bancar.
            </p>

            <p className="leading-6">
              Plățile online sunt procesate printr-un procesator securizat de
              plăți, conform standardelor de securitate bancară.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">
              3. Scopurile prelucrării datelor
            </h2>

            <ul className="list-disc pl-6 flex flex-col gap-1">
              <li>Procesarea comenzilor</li>
              <li>Confirmarea și livrarea produselor</li>
              <li>Gestionarea contului de utilizator</li>
              <li>Comunicarea cu clientul</li>
              <li>Prevenirea fraudelor</li>
              <li>Îmbunătățirea serviciilor oferite</li>
              <li>Respectarea obligațiilor legale</li>
            </ul>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">
              4. Temeiul legal al prelucrării
            </h2>

            <ul className="list-disc pl-6 flex flex-col gap-1">
              <li>Executarea contractului (comanda plasată)</li>
              <li>Consimțământul utilizatorului</li>
              <li>Obligațiile legale aplicabile în Republica Moldova</li>
            </ul>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">5. Plăți online</h2>

            <ul className="list-disc pl-6 flex flex-col gap-1">
              <li>
                Tranzacția este procesată printr-un operator terț securizat
              </li>
              <li>
                Datele cardului nu sunt accesibile și nu sunt stocate de
                topwatch.md
              </li>
              <li>
                Procesatorul de plăți poate prelucra datele conform propriei
                politici de confidențialitate
              </li>
            </ul>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">
              6. Transmiterea datelor către terți
            </h2>

            <p className="leading-6 mb-4">
              Datele personale nu sunt vândute sau închiriate.
            </p>

            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>Procesatorului de plăți</li>
              <li>Autorităților publice, la solicitare legală</li>
            </ul>

            <p className="leading-6">
              Livrarea produselor este efectuată direct de administratorul
              site-ului, fără implicarea firmelor de curierat.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">
              7. Conturi de utilizator
            </h2>

            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>Acces rapid la comenzile anterioare</li>
              <li>Salvarea datelor pentru comenzi viitoare</li>
            </ul>

            <p className="leading-6">
              Parolele sunt stocate în formă criptată. Utilizatorul este
              responsabil pentru păstrarea confidențialității contului.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">
              8. Perioada de stocare
            </h2>

            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>Pe durata necesară procesării comenzilor</li>
              <li>Atât timp cât contul este activ</li>
              <li>Conform obligațiilor legale de arhivare</li>
            </ul>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">
              9. Drepturile persoanei vizate
            </h2>

            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>Acces la date</li>
              <li>Rectificarea datelor</li>
              <li>Ștergerea datelor</li>
              <li>Limitarea prelucrării</li>
              <li>Opoziție la prelucrare</li>
            </ul>

            <p className="leading-6">
              Solicitările se pot transmite la adresa de email indicată mai sus.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">
              10. Securitatea datelor
            </h2>

            <p className="leading-6">
              Site-ul utilizează conexiune securizată SSL și măsuri tehnice
              pentru protejarea informațiilor împotriva accesului neautorizat,
              pierderii sau utilizării abuzive.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">11. Modificări</h2>

            <p className="leading-6">
              Ne rezervăm dreptul de a actualiza prezenta Politică. Orice
              modificare va fi publicată pe această pagină.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
