import Image from "next/image";
import BackLink from "./BackLink";
import CustomLink from "@/components/common/CustomLink";

export default function AuthHeader() {
  return (
    <div className="flex items-start xs:items-center justify-between flex-col xs:flex-row xl:hidden w-full">
      <CustomLink
        variant="empty"
        href="/"
        className="text-primary uppercase font-black text-xl xxs:text-2xl xs:text-3xl tracking-wider flex items-center gap-2 mb-4 xs:mb-0 self-center xs:self-start"
      >
        <Image
          src="/images/tw-watch-logo.svg"
          loading="eager"
          alt="Topwatch.md logo"
          width="55"
          height="55"
          unoptimized
          className="w-12 h-auto"
        />
        <span>topwatch.md</span>
      </CustomLink>
      <BackLink />
    </div>
  );
}
