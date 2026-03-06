"use client";

import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

import InputContainer from "@/components/common/input/InputContainer";
import Label from "@/components/common/input/Label";
import Input from "@/components/common/input/Input";
import Message from "@/components/common/Message";
import HidePasswordInput from "@/components/common/input/HidePasswordInput";
import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import CustomLink from "@/components/common/CustomLink";

import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/lib/validators/login.schema";
import { Login } from "@/lib/types/user";
import { useLogin } from "../hooks/useLogin";

export default function LoginForm() {
  const methods = useForm<Login>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });
  const { login, loginWithGoogle, isLoading, error } = useLogin();

  const {
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit: SubmitHandler<Login> = (data) => login(data);

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col gap-8">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col">
          <div className="flex flex-col gap-3 mb-4">
            <InputContainer>
              <Label htmlFor="email">Adresa de email</Label>
              <Input
                id="email"
                name="email"
                placeholder="Introduceți adresa de email"
              />
              {errors.email && (
                <Message variant="error">{errors.email.message}</Message>
              )}
            </InputContainer>
            <HidePasswordInput
              name="password"
              label="Parola"
              htmlFor="password"
              placeholder="Introduceți parola"
              error={errors.password?.message}
            />
          </div>

          {/* <CustomLink
            href="/forgot-password"
            variant="empty"
            className="self-end mb-4"
          >
            Ai uitat parola?
          </CustomLink> */}

          {error && (
            <span className="text-center mb-2">
              <Message variant="error">{error}</Message>
            </span>
          )}

          <Button size="full" disabled={isLoading} className="mb-3">
            Autentificare
          </Button>

          <p className="text-zinc-400 font-medium flex items-center gap-1 self-center">
            <span>Nu ai cont?</span>
            <CustomLink
              href="/register"
              variant="empty"
              className="text-primary"
            >
              Înregistrare
            </CustomLink>
          </p>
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
            onClick={loginWithGoogle}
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
