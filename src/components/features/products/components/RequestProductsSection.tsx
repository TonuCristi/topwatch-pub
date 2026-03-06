import { ReactNode } from "react";

import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";

import { cn } from "@/lib/utils/cn";

type Props = {
  children?: ReactNode;
};

export default function RequestProductsSection({ children }: Props) {
  return (
    <div className="bg-section-gradient h-auto bg-center bg-cover bg-no-repeat 2xl:rounded-xl">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center md:gap-16 lg:gap-8 px-4 py-6 sm:p-8">
        <div
          className={cn(
            "flex-col gap-2 justify-self-start flex md:hidden",
            children && "hidden md:flex",
          )}
        >
          <div className="text-white mb-4">
            <h2 className="text-2xl xs:text-3xl font-bold tracking-wider mb-2">
              Nu găsești modelul dorit?
            </h2>
            <p className="xs:text-lg">
              Îl aducem pentru tine - autentic, rapid, la preț corect.
            </p>
          </div>
          <CustomLink
            variant="secondary"
            size="auto"
            href="tel:+37360189078"
            className="flex items-center gap-1 w-min"
          >
            <span>Contactează-ne</span>
            <span className="text-lg">
              <Icon name="phone" />
            </span>
          </CustomLink>
        </div>

        {children && children}
      </div>
    </div>
  );
}
