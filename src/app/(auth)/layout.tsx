import { ReactNode } from "react";

import Image from "next/image";
import Icon from "@/components/common/Icon";
import CustomLink from "@/components/common/CustomLink";

type Props = {
  children: ReactNode;
};

export default async function AuthLayout({ children }: Props) {
  return (
    <div className="p-4 xl:p-8 xl:h-dvh">
      <div className="grid grid-cols-1 xl:grid-cols-2 h-full">
        <div className="relative rounded-xl hidden xl:block p-8 overflow-hidden">
          <Image
            src="/images/bg-hero-gradient.webp"
            loading="eager"
            alt="Auth image"
            fill
            quality={75}
            unoptimized
            className="z-0 2xl:rounded-xl object-top object-cover"
          />
          <div className="flex items-center justify-between w-full relative z-10">
            <CustomLink
              variant="empty"
              href="/"
              prefetch
              className="text-white uppercase font-black text-3xl tracking-wider flex items-center gap-2"
            >
              <Image
                src="/images/logo-white.svg"
                alt="Topwatch.md logo"
                width="55"
                height="55"
                unoptimized
              />
              <span>topwatch.md</span>
            </CustomLink>
            <CustomLink
              variant="empty"
              href="/"
              prefetch
              className="bg-white/10 backdrop-blur-sm hover:bg-white/20 transition text-nowrap font-semibold py-2 px-4 rounded-3xl text-white flex items-center gap-2"
            >
              <span className="text-lg">
                <Icon name="arrowLeft" />
              </span>
              <span>Înapoi la site</span>
            </CustomLink>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
