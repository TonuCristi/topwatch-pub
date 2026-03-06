import Breadcrump from "@/components/common/Breadcrump";
import CustomLink from "@/components/common/CustomLink";

export const metadata = {
  title: "Despre noi - TopWatch.md",
  description:
    "Descoperă povestea TopWatch.md și pasiunea noastră pentru ceasuri.",
  alternates: {
    canonical: "https://www.topwatch.md/about",
  },
  keywords: ["despre noi", "TopWatch.md", "echipă", "ceasuri"],
};

export default async function AboutPage() {
  return (
    <div className="min-h-dvh px-4 sm:px-8 2xl:px-0 pb-8">
      <div className="mb-8">
        <Breadcrump />
      </div>

      <div className="w-full md:w-2xl md:mx-auto">
        <h1 className="font-bold text-xl sm:text-2xl uppercase mb-2">
          Despre noi
        </h1>

        <div className="mb-8 pb-8 border-b border-zinc-300">
          <CustomLink variant="empty" href="/" className="font-semibold">
            topwatch.md
          </CustomLink>
        </div>

        <div className="flex flex-col gap-8 divide-y divide-zinc-300">
          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">Cine suntem</h2>

            <p className="leading-6 mb-4">
              <strong>topwatch.md</strong> este un magazin online de ceasuri
              originale, activ pe piața din Republica Moldova de peste 3 ani.
            </p>

            <p className="leading-6 mb-4">
              Suntem un brand tânăr și modern, construit pentru clienții care
              apreciază calitatea, autenticitatea și serviciile eficiente.
            </p>

            <p className="leading-6">
              Echipa noastră combină pasiunea pentru ceasuri cu experiența în
              comerț online, asigurând o experiență de cumpărare sigură și
              profesională.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">Misiunea noastră</h2>

            <p className="leading-6 mb-4">
              Misiunea noastră este simplă: să oferim ceasuri originale și un
              suport real pentru fiecare client.
            </p>

            <p className="leading-6">
              Ne dorim ca fiecare comandă să fie mai mult decât un simplu produs
              livrat — să fie o experiență completă, rapidă și fără griji.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">Ce ne diferențiază</h2>

            <p className="leading-6 mb-4">
              La <strong>topwatch.md</strong> nu vindem doar produse, ci oferim
              încredere și siguranță:
            </p>

            <ul className="list-disc pl-6 flex flex-col gap-1">
              <li>
                Suport puternic, disponibil pentru orice întrebare sau
                solicitare
              </li>
              <li>Confirmarea și verificarea fiecărei comenzi</li>
              <li>Livrare rapidă pe tot teritoriul Republicii Moldova</li>
              <li>Produse originale, fiecare cu garanție de 24 de luni</li>
              <li>
                Posibilitatea de a aduce la cererea clientului orice model dorit
              </li>
              <li>Proces de comandă simplu și plăți online securizate</li>
            </ul>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">Suportul nostru</h2>

            <p className="leading-6 mb-4">
              Clienții noștri primesc asistență reală și promptă, înainte, în
              timpul și după plasarea comenzii:
            </p>

            <ul className="list-disc pl-6 flex flex-col gap-1 mb-4">
              <li>
                Consultanță personalizată pentru alegerea ceasului potrivit
              </li>
              <li>
                Răspuns rapid la întrebări prin email, telefon sau mesagerie
              </li>
              <li>
                Asistență post-vânzare și gestionarea rapidă a solicitărilor de
                garanție
              </li>
              <li>Claritate și transparență în fiecare etapă a comenzii</li>
            </ul>

            <p className="leading-6">
              Credem că un client informat și asistat corect se simte în
              siguranță și revine cu încredere.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">
              Flexibilitate pentru fiecare client
            </h2>

            <p className="leading-6 mb-4">
              Pe lângă modelele disponibile pe site, putem aduce ceasuri la
              cererea clientului.
            </p>

            <p className="leading-6">
              Indiferent dacă cauți un model rar, un brand specific sau o ediție
              limitată, echipa noastră verifică disponibilitatea și condițiile
              de livrare, oferindu-ți soluții adaptate dorințelor tale.
            </p>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">Valorile noastre</h2>

            <ul className="list-disc pl-6 flex flex-col gap-1">
              <li>
                <strong>Autenticitate</strong> – toate produsele sunt originale
                și verificate
              </li>
              <li>
                <strong>Profesionalism</strong> – livrare rapidă, suport
                constant și respect pentru client
              </li>
              <li>
                <strong>Transparență</strong> – informații clare și corecte la
                fiecare pas
              </li>
              <li>
                <strong>Orientare către client</strong> – ne adaptăm dorințelor
                tale și oferim soluții rapide
              </li>
            </ul>
          </section>

          <section className="pb-8">
            <h2 className="text-lg font-semibold mb-2">Viziunea noastră</h2>

            <p className="leading-6 mb-4">
              Vrem să fim alegerea principală a tuturor pasionaților de ceasuri
              din Moldova — un brand de încredere, flexibil și profesionist,
              care combină calitate, autenticitate și suport real.
            </p>

            <p className="leading-6">
              <strong>topwatch.md</strong> nu este doar un magazin online. Este
              un partener pentru cei care caută ceasuri originale, livrare
              sigură și o experiență completă de cumpărare.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
