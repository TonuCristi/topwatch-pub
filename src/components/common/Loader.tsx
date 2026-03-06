import { cva, VariantProps } from "class-variance-authority";

import Image from "next/image";

const loader = cva(["rounded-full animate-spin shrink-0"], {
  variants: {
    variant: {
      large: "w-16 h-16 border-10",
      medium: "w-12 h-12 border-8",
      small: "w-8 h-8 border-6",
    },
    color: {
      gray: "border-zinc-400 border-r-primary",
      white: "border-zinc-400/30 border-r-white",
    },
  },
  defaultVariants: {
    variant: "large",
    color: "gray",
  },
});

type Props = VariantProps<typeof loader>;

export default function Loader({ variant, color }: Props) {
  return (
    <div className="relative w-min">
      <div className={loader({ variant, color })}></div>
      <div className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <Image
          src="/images/tw-logo.svg"
          loading="eager"
          alt="Topwatch.md logo"
          width="35"
          height="35"
          unoptimized
        />
      </div>
    </div>
  );
}
