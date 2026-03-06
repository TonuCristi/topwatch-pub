import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function AuthContainer({ children }: Props) {
  return (
    <div className="flex items-center xl:justify-center flex-col xl:flex-row gap-16 xs:gap-24 xl:gap-0 w-full xxxs:w-4/5 m-auto xs:m-0 xs:w-auto">
      {children}
    </div>
  );
}
