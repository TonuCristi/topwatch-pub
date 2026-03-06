import { DetailedHTMLProps, InputHTMLAttributes, useState } from "react";

import Icon from "../Icon";
import Input from "./Input";
import InputContainer from "./InputContainer";
import Label from "./Label";
import Message from "../Message";

type Props = DetailedHTMLProps<
  InputHTMLAttributes<HTMLInputElement>,
  HTMLInputElement
> & {
  name: string;
  label: string;
  htmlFor: string;
  error?: string;
};

export default function HidePasswordInput({
  name,
  label,
  htmlFor,
  error,
  ...props
}: Omit<Props, "variant" | "size">) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <InputContainer>
      <Label htmlFor={htmlFor}>{label}</Label>
      <Input
        {...props}
        name={name}
        type={isOpen ? "text" : "password"}
        rightIcon={isOpen ? <Icon name="closedEye" /> : <Icon name="eye" />}
        onRightIconClick={() => setIsOpen((prev) => !prev)}
      />
      {error && <Message variant="error">{error}</Message>}
    </InputContainer>
  );
}
