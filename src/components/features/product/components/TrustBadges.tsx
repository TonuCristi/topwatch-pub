"use client";

import { ReactNode, useState } from "react";
import { cva, VariantProps } from "class-variance-authority";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import Overlay from "@/components/common/Overlay";
import Image from "next/image";

import { cn } from "@/lib/utils/cn";

type TrustBadge = {
  label: string;
  icon: ReactNode;
  description: ReactNode;
  listTitleFirst?: string;
  listFirst?: string[];
  listTitleSecond?: string;
  listSecond?: string[];
  shortDescription?: string;
  icons?: ReactNode[];
};

const trustBadges: TrustBadge[] = [
  {
    label: "Returnare",
    icon: <Icon name="refresh" />,
    description:
      "Ne dorim să fii pe deplin mulțumit de achiziția ta. Dacă produsul comandat nu corespunde așteptărilor tale, ai posibilitatea de a-l returna în termen de 14 zile calendaristice de la data primirii comenzii.",
    listTitleFirst: "Produsul returnat trebuie să fie:",
    listFirst: [
      "În stare originală, fără urme de utilizare",
      "Cu toate accesoriile incluse",
      "În ambalajul original",
    ],
    shortDescription:
      "După recepționarea și verificarea produsului returnat, contravaloarea acestuia va fi rambursată în cel mai scurt timp, folosind aceeași metodă de plată utilizată la plasarea comenzii.Costurile de transport pentru retur pot fi suportate de către client, cu excepția cazurilor în care produsul a fost livrat greșit sau prezintă defecte.Pentru inițierea returului, te rugăm să ne contactezi prin email sau telefon, iar echipa noastră îți va oferi toate informațiile necesare.",
  },
  {
    label: "Plăți sigure",
    icon: <Icon name="lock" />,
    description:
      "Toate plățile efectuate pe TOPWATCH.MD sunt procesate prin sisteme securizate, folosind tehnologii moderne de criptare a datelor. Informațiile tale financiare sunt protejate și nu sunt stocate pe serverele noastre. Datele cardului sunt transmise direct către procesatorii de plăți autorizați, conform standardelor internaționale de securitate.",
    listTitleFirst: "Metode de plată disponibile:",
    listFirst: [
      "Plata ramburs (cash la livrare)",
      "Card bancar (Visa, Mastercard)",
      "Transfer bancar (MIA)",
      "Apple Pay",
    ],
    shortDescription:
      "Indiferent de metoda aleasă, comanda ta este procesată rapid și în siguranță.",
    icons: [
      <Image
        loading="eager"
        key="visaCard"
        src="/images/visaCard.svg"
        alt="visa"
        width="25"
        height="25"
        unoptimized
      />,
      <Image
        loading="eager"
        key="masterCard"
        src="/images/masterCard.svg"
        alt="master"
        width="25"
        height="25"
        unoptimized
      />,
      <span key="applePay" className="text-lg">
        <Icon name="applePay" />
      </span>,
    ],
  },
  {
    label: "Livrare",
    icon: <Icon name="truck" />,
    description:
      "Oferim livrare gratuită pentru toate comenzile plasate pe TOPWATCH.MD.",
    listFirst: [
      "Livrarea se efectuează exclusiv pe teritoriul Republicii Moldova",
      "Produsele sunt livrate prin serviciul propriu de curierat",
      "Termen estimativ: 1–3 zile lucrătoare, dacă nu este specificat altfel",
    ],
    shortDescription:
      "Clientul este responsabil pentru furnizarea corectă și completă a adresei de livrare. Comenzile sunt procesate rapid și expediate în cel mai scurt timp, astfel încât să te bucuri cât mai repede de ceasul ales.",
  },
  {
    label: "Garanție",
    icon: <Icon name="badgeCheck" />,
    description:
      "Toate ceasurile comercializate pe TOPWATCH.MD beneficiază de garanție de 24 de luni, conform legislației în vigoare.",
    listTitleFirst: "Garanția acoperă:",
    listFirst: ["Defectele de fabricație"],
    listTitleSecond: "Garanția nu acoperă:",
    listSecond: [
      "Uzura normală",
      "Deteriorări cauzate de utilizare necorespunzătoare",
      "Lovituri sau șocuri mecanice",
      "Contact cu apă pentru modelele nerezistente",
      "Intervenții neautorizate",
    ],
    shortDescription:
      "Garanția acoperă defectele de fabricație și problemele de funcționare apărute în condiții normale de utilizare. În cazul unei neconformități, produsul va fi reparat, înlocuit sau contravaloarea acestuia va fi rambursată, conform condițiilor de garanție.",
  },
];

const trustBadgesContainer = cva(
  ["disabled:cursor-not-allowed cursor-pointer text-nowrap"],
  {
    variants: {
      variant: {
        product: "grid grid-cols-4 items-center justify-center gap-4 xs:gap-8",
        footer: "flex items-center justify-center gap-4 xxxs:gap-6 xxs:gap-8",
      },
    },
    defaultVariants: {
      variant: "product",
    },
  },
);

const trustBadgeItem = cva(
  [
    "disabled:cursor-not-allowed cursor-pointer text-nowrap flex flex-col items-center gap-2 cursor-pointer [&>*:nth-child(1)]:transition-all",
  ],
  {
    variants: {
      variant: {
        product:
          "active:[&>*:nth-child(1)]:bg-white-hover hover:[&>*:nth-child(1)]:bg-white-hover",
        footer:
          "active:[&>*:nth-child(1)]:bg-zinc-700 hover:[&>*:nth-child(1)]:bg-zinc-700",
      },
    },
    defaultVariants: {
      variant: "product",
    },
  },
);

const trustBadgeIcon = cva(
  ["disabled:cursor-not-allowed cursor-pointer text-nowrap rounded-full p-2"],
  {
    variants: {
      variant: {
        product: "bg-zinc-200/50 text-2xl",
        footer: "bg-zinc-900 text-3xl",
      },
    },
    defaultVariants: {
      variant: "product",
    },
  },
);

type Props = VariantProps<typeof trustBadgesContainer>;

export default function TrustBadges({ variant }: Props) {
  const [trustBadge, setTrustBadge] = useState<TrustBadge | null>(null);

  return (
    <>
      <ul className={cn(trustBadgesContainer({ variant }))}>
        {trustBadges.map((trustBadge) => (
          <li key={trustBadge.label}>
            <Button
              variant="empty"
              onClick={() => setTrustBadge(trustBadge)}
              className={cn(trustBadgeItem({ variant }))}
            >
              <div className={cn(trustBadgeIcon({ variant }))}>
                {trustBadge.icon}
              </div>
              <span className="font-medium text-xs text-nowrap">
                {trustBadge.label}
              </span>
            </Button>
          </li>
        ))}
      </ul>
      {trustBadge && (
        <Overlay>
          <div className="w-full xxs:w-5/6 sm:w-md h-11/12 xs:h-2/3 bg-white rounded-xl flex flex-col overflow-hidden">
            <Button
              variant="empty"
              onClick={() => setTrustBadge(null)}
              className="*:stroke-3 text-lg w-8 h-8 border-2 border-primary text-primary shrink-0 flex items-center justify-center rounded-full self-end mt-5 mr-5"
            >
              <Icon name="xMark" />
            </Button>

            <div className="py-4 sm:py-8 px-8 flex flex-col items-center h-full overflow-hidden">
              <div className="text-2xl bg-zinc-200/50 rounded-full p-2 mb-2">
                {trustBadge.icon}
              </div>
              <span className="font-medium text-xs text-nowrap mb-8 sm:mb-12">
                {trustBadge.label}
              </span>
              <h2 className="font-medium text-2xl text-nowrap self-start mb-4">
                {trustBadge.label}
              </h2>
              <div className="h-full overflow-auto scrollbar text-xs flex flex-col pr-5">
                {trustBadge.description && (
                  <p className="leading-5">{trustBadge.description}</p>
                )}
                {trustBadge.listFirst && (
                  <span className="mt-8">{trustBadge.listTitleFirst}</span>
                )}
                {trustBadge.listFirst && (
                  <ul className="list-disc pl-10 flex flex-col gap-2 mt-4">
                    {trustBadge.listFirst.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {trustBadge.listSecond && (
                  <span className="mt-8">{trustBadge.listTitleSecond}</span>
                )}
                {trustBadge.listSecond && (
                  <ul className="list-disc pl-10 flex flex-col gap-2 mt-4">
                    {trustBadge.listSecond.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {trustBadge.shortDescription && (
                  <p className="leading-5 mt-8">
                    {trustBadge.shortDescription}
                  </p>
                )}
                {trustBadge.icons && (
                  <ul className="flex items-center gap-8 mt-4 justify-center">
                    {trustBadge.icons.map((icon, i) => (
                      <li key={i}>{icon}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </Overlay>
      )}
    </>
  );
}
