"use client";

import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

import InputContainer from "@/components/common/input/InputContainer";
import Label from "@/components/common/input/Label";
import Input from "@/components/common/input/Input";
import Message from "@/components/common/Message";
import Button from "@/components/common/Button";

import { zodResolver } from "@hookform/resolvers/zod";
import { ForgotPassword } from "@/lib/types/user";
import { useForgotPassword } from "../hooks/useForgotPassword";
import { forgotPasswordSchema } from "@/lib/validators/forgotPassword.schema";

export default function ForgotPasswordForm() {
  const methods = useForm<ForgotPassword>({
    defaultValues: {
      email: "",
    },
    resolver: zodResolver(forgotPasswordSchema),
  });
  const { forgotPassword, isEmailSent, isLoading, error } = useForgotPassword();

  const {
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit: SubmitHandler<ForgotPassword> = (data) =>
    forgotPassword(data);

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col gap-8">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
          {isEmailSent ? (
            <p className="font-medium">Linkul de resetare a fost trimis.</p>
          ) : (
            <>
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

              {error && (
                <span className="text-center mb-2">
                  <Message variant="error">{error}</Message>
                </span>
              )}

              <Button size="full" disabled={isLoading} className="mb-3">
                Trimite linkul de resetare
              </Button>
            </>
          )}
        </form>
      </div>
    </FormProvider>
  );
}
