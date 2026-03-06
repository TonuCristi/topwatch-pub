import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function AuthTitle({ children }: Props) {
  return (
    <h2 className="text-2xl xs:text-3xl sm:text-5xl font-bold mb-2">
      {children}
    </h2>
  );
}
