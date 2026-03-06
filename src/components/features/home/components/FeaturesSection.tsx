import Icon from "@/components/common/Icon";

export default function FeaturesSection() {
  const features = [
    {
      icon: <Icon name="shieldCheck" />,
      title: "Ceasuri originale",
      content:
        "Garanție 100% autenticitate, acte oficiale incluse, cumpărați mereu modele originale verificate.",
    },
    {
      icon: <Icon name="tags" />,
      title: "Prețuri corecte",
      content:
        "Fără supraprețuri inutile, primești întotdeauna valoare reală pentru ceasurile autentice cumpărate.",
    },
    {
      icon: <Icon name="truck" />,
      title: "Livrare rapidă",
      content:
        "Expediem în 2 – 3 zile în toată Moldova, livrare sigură și promptă garantată.",
    },
    {
      icon: <Icon name="group" />,
      title: "Magazin de încredere",
      content:
        "Peste 5000 clienți mulțumiți, experiență stabilă, serioasă și servicii profesionale garantate.",
    },
  ];

  return (
    <section className="px-4 sm:px-8 2xl:px-0 mb-24">
      <ul className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feature) => (
          <li
            key={feature.title}
            className="rounded-xl p-2 sm:p-4 flex flex-col items-center shadow-md shadow-zinc-400 bg-zinc-100"
          >
            <span className="text-5xl mb-4">{feature.icon}</span>
            <h2 className="text-lg font-bold mb-2 text-center">
              {feature.title}
            </h2>
            <p className="text-center font-medium">{feature.content}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
