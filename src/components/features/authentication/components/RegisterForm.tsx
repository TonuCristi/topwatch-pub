"use client";

import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Button from "@/components/common/Button";
import HidePasswordInput from "@/components/common/input/HidePasswordInput";
import Input from "@/components/common/input/Input";
import InputContainer from "@/components/common/input/InputContainer";
import Label from "@/components/common/input/Label";
import Message from "@/components/common/Message";
import Icon from "@/components/common/Icon";

import { registerSchema } from "@/lib/validators/register.schema";
import { Register } from "@/lib/types/user";
import { useRegister } from "../hooks/useRegister";

const inputs = [
  {
    label: "Nume complet",
    htmlFor: "fullName",
    name: "fullName",
    placeholder: "Introduceți numele complet",
  },
  {
    label: "Adresă de email",
    htmlFor: "email",
    name: "email",
    placeholder: "Introduceți adresa de email",
  },
] as const;

export default function RegisterForm() {
  const methods = useForm<Register>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
    resolver: zodResolver(registerSchema),
  });
  const { register, registerWithGoogle, isLoading, error } = useRegister();

  const {
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit: SubmitHandler<Register> = (data) => register(data);

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col gap-8">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
          <div className="grid grid-cols-1 gap-y-3 gap-x-2 mb-4">
            {inputs.map(({ label, htmlFor, name, placeholder }) => (
              <InputContainer key={name}>
                <Label htmlFor={htmlFor}>{label}</Label>
                <Input id={htmlFor} name={name} placeholder={placeholder} />
                {errors[name] && (
                  <Message variant="error">{errors[name].message}</Message>
                )}
              </InputContainer>
            ))}
            <HidePasswordInput
              id="password"
              name="password"
              label="Parolă"
              htmlFor="password"
              placeholder="Introduceți parola"
              error={errors.password?.message}
            />
          </div>

          {error && (
            <span className="text-center mb-2">
              <Message variant="error">{error}</Message>
            </span>
          )}

          <Button size="full" disabled={isLoading}>
            Creează cont
          </Button>
        </form>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <span className="h-0.5 w-full bg-zinc-300"></span>
          <span className="text-zinc-500 font-medium">sau</span>
          <span className="h-0.5 w-full bg-zinc-300"></span>
        </div>

        <div className="flex flex-col gap-4">
          <Button
            variant="secondary"
            disabled={isLoading}
            onClick={registerWithGoogle}
            className="flex items-center justify-center gap-2 font-semibold"
          >
            <span className="text-xl">
              <Icon name="google" />
            </span>
            <span>Continuă cu Google</span>
          </Button>
          {/* <Button
                    variant="secondary"
                    disabled={isLoading}
                    onClick={loginWithFacebook}
                    className="flex items-center justify-center gap-2 font-semibold"
                  >
                    <span className="text-blue-500 text-xl">
                      <Icon name="facebook" />
                    </span>
                    <span>Continuă cu Facebook</span>
                  </Button> */}
        </div>
      </div>
    </FormProvider>
  );
}
