import Image from "next/image";
import CustomLink from "../CustomLink";
import TrustBadges from "@/components/features/product/components/TrustBadges";
import Icon from "../Icon";

const contactLinks = [
  {
    href: "tel:+37360189078",
    label: "+373 (60) 189078",
  },
  {
    href: "mailto:contact.topwatch.md@gmail.com",
    label: "contact.topwatch.md@gmail.com",
  },
];

const infoLinks = [
  {
    href: "privacy-policy",
    label: "Politica de confidențialitate",
  },
  {
    href: "terms-conditions",
    label: "Condiții comerciale",
  },
  {
    href: "about",
    label: "Despre noi",
  },
  // {
  //   href: "blog",
  //   label: "Blog",
  // },
];

const socialLinks = [
  {
    "aria-label": "Facebook",
    href: "https://www.facebook.com/profile.php?id=61558963736051",
    icon: <Icon name="facebook" />,
  },
  {
    "aria-label": "Instagram",
    href: "https://www.instagram.com/topwatch.md/",
    icon: <Icon name="instagram" />,
  },
  {
    "aria-label": "Viber",
    href: "viber://chat?number=+37360189078",
    icon: <Icon name="viber" />,
  },
  {
    "aria-label": "Whatsapp",
    href: "https://wa.me/37360189078",
    icon: <Icon name="whatsapp" />,
  },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white px-4 sm:px-8 lg:px-16 2xl:rounded-t-xl">
      <div className="py-4 sm:py-8 lg:py-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 md:gap-x-24 xl:gap-x-72 gap-y-8 md:gap-y-6">
        <div className="flex flex-col gap-2 items-start">
          <CustomLink
            href="/"
            variant="empty"
            className="uppercase font-black text-lg md:text-xl xl:text-3xl tracking-wider flex items-center gap-2"
          >
            <Image
              src="/images/logo-white.svg"
              alt="Topwatch.md logo"
              width="45"
              height="45"
              unoptimized
            />
            <span>topwatch.md</span>
          </CustomLink>
          <p className="font-medium text-shadow-md leading-7">
            Gamă variată de ceasuri, livrare rapidă și suport dedicat pentru
            fiecare client.
          </p>
        </div>

        <div className="w-min justify-self-center self-center md:row-span-3 mb-8">
          <TrustBadges variant="footer" />
        </div>

        <div className="flex items-center flex-col xs:flex-row justify-between gap-4">
          <ul className="flex items-center gap-8 text-xl text-white">
            {socialLinks.map((link) => (
              <li key={link.href} className="flex items-center justify-center">
                <CustomLink
                  variant="empty"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link["aria-label"]}
                  href={link.href}
                  className="text-nowrap text-white md:text-lg active:text-zinc-400 hover:text-zinc-400 transition-colors"
                >
                  {link.icon}
                </CustomLink>
              </li>
            ))}
          </ul>
          <ul className="flex md:hidden flex-col sm:flex-row items-center gap-4 xs:gap-8 md:grid-start-1 md:row-start-3 md:mt-8">
            {contactLinks.map((link) => (
              <li key={link.href}>
                <CustomLink
                  variant="empty"
                  href={link.href}
                  className="text-nowrap text-white md:text-lg active:text-zinc-400 hover:text-zinc-400 transition-colors"
                >
                  {link.label}
                </CustomLink>
              </li>
            ))}
          </ul>
        </div>

        <ul className="hidden md:flex items-center gap-8 grid-start-1 row-start-3 mt-8">
          {contactLinks.map((link) => (
            <li key={link.href}>
              <CustomLink
                variant="empty"
                href={link.href}
                className="text-nowrap text-white md:text-lg active:text-zinc-400 hover:text-zinc-400 transition-colors"
              >
                {link.label}
              </CustomLink>
            </li>
          ))}
        </ul>
      </div>

      <div className="py-4 sm:py-8 lg:py-12 border-t border-zinc-600 flex gap-8 flex-col-reverse lg:flex-row lg:items-center lg:justify-between">
        <span className="text-nowrap text-center">
          Copyright © {new Date().getFullYear()} TOPWATCH.MD
        </span>
        <ul className="grid gri-cols-1 xs:grid-cols-2 sm:grid-cols-[repeat(4,auto)] sm:items-center justify-between gap-8 xs:*:nth-3:col-start-2 xs:*:nth-3:row-start-1 sm:*:nth-3:col-start-3 sm:*:nth-3:row-start-1">
          {infoLinks.map((link) => (
            <li key={link.href}>
              <CustomLink
                variant="empty"
                href={`/${link.href}`}
                className="text-nowrap text-zinc-400 active:text-white hover:text-white transition-colors"
              >
                {link.label}
              </CustomLink>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
