"use client";

import { FormProvider, SubmitHandler, useForm } from "react-hook-form";

import Message from "@/components/common/Message";
import Button from "@/components/common/Button";
import HidePasswordInput from "@/components/common/input/HidePasswordInput";

import { zodResolver } from "@hookform/resolvers/zod";
import { ResetPassword } from "@/lib/types/user";
import { resetPasswordSchema } from "@/lib/validators/resetPassword.schema";
import { useResetPassword } from "../hooks/useResetPassword";

export default function ResetPasswordForm() {
  const methods = useForm<ResetPassword>({
    defaultValues: {
      newPassword: "",
    },
    resolver: zodResolver(resetPasswordSchema),
  });
  const { resetPassword, isLoading, error } = useResetPassword();

  const {
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit: SubmitHandler<ResetPassword> = (data) => resetPassword(data);

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col gap-8">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3">
          <HidePasswordInput
            name="newPassword"
            label="Parola nouă"
            htmlFor="newPassword"
            placeholder="Introduceți parola nouă"
            error={errors.newPassword?.message}
          />

          {error && (
            <span className="text-center mb-2">
              <Message variant="error">{error}</Message>
            </span>
          )}

          <Button size="full" disabled={isLoading} className="mb-3">
            Resetează parola
          </Button>
        </form>
      </div>
    </FormProvider>
  );
}
