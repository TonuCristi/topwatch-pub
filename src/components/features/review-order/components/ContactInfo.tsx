"use client";

import { useFormContext } from "react-hook-form";

import Icon from "@/components/common/Icon";
import Input from "@/components/common/input/Input";
import InputContainer from "@/components/common/input/InputContainer";
import Label from "@/components/common/input/Label";
import Message from "@/components/common/Message";
import Image from "next/image";
import Textarea from "@/components/common/input/Textarea";

import { OrderDetailsForm } from "@/lib/types/reviewOrder";

const inputs = [
  {
    label: "Email",
    htmlFor: "email",
    name: "email",
    type: "text",
    placeholder: "Introduceți adresa de email",
    icon: <Icon name="paperPlane" />,
  },
  {
    label: "Nume complet",
    htmlFor: "fullName",
    name: "fullName",
    type: "text",
    placeholder: "Introduceți numele complet",
    icon: <Icon name="user" />,
  },
  {
    label: "Număr de telefon",
    htmlFor: "phoneNumber",
    name: "phoneNumber",
    type: "tel",
    placeholder: "Introduceți numărul de telefon",
    icon: (
      <div className="flex items-center gap-2 border-r-2 pr-2 border-r-zinc-400">
        <Image
          src="/images/moldovaFlag.svg"
          loading="eager"
          alt="Watch photo"
          width="25"
          height="25"
          unoptimized
          className="rounded-full"
        />
        <span className="text-xs font-semibold">+373</span>
      </div>
    ),
  },
  {
    label: "Oraș",
    htmlFor: "city",
    name: "city",
    type: "text",
    placeholder: "Introduceți orașul",
    icon: <Icon name="pin" />,
  },
  {
    label: "Adresă",
    htmlFor: "address",
    name: "address",
    type: "text",
    placeholder: "Introduceți adresa",
    icon: <Icon name="pinHouse" />,
  },
] as const;

export default function ContactInfo() {
  const {
    formState: { errors },
  } = useFormContext<OrderDetailsForm>();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 items-top gap-x-8 gap-y-6 lg:*:first:col-span-2 sm:*:last:col-span-2 px-4 sm:px-8 lg:pr-0 2xl:pl-0">
      {inputs.map(({ label, htmlFor, name, type, placeholder, icon }) => (
        <InputContainer key={name}>
          <Label htmlFor={htmlFor}>{label}</Label>
          <Input
            id={htmlFor}
            name={name}
            type={type}
            leftIcon={<span className="text-2xl">{icon}</span>}
            placeholder={placeholder}
            className="border-x-transparent border-t-transparent rounded-none border-b-primary"
          />
          {errors[name] && errors[name].message && (
            <Message variant="error">{errors[name].message}</Message>
          )}
        </InputContainer>
      ))}
      <InputContainer>
        <Label htmlFor="orderNote">Instrucțiuni pentru livrare</Label>
        <Textarea
          id="orderNote"
          name="orderNote"
          rows={4}
          placeholder="Ex: livrare până joi, interval orar preferat"
          className="border-primary"
        />
        {errors.orderNote && errors.orderNote.message && (
          <Message variant="error">{errors.orderNote.message}</Message>
        )}
      </InputContainer>
    </div>
  );
}
