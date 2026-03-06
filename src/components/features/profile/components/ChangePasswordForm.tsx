import { Dispatch, SetStateAction, useTransition } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import HidePasswordInput from "@/components/common/input/HidePasswordInput";

import { changePasswordSchema } from "@/lib/validators/changePassword.schema";
import { ChangePassword } from "@/lib/types/user";
import { authClient } from "@/lib/auth/auth-client";

const inputs = [
  {
    label: "Parola veche",
    htmlFor: "oldPassword",
    name: "oldPassword",
    placeholder: "Introduceți parola veche",
  },
  {
    label: "Parola nouă",
    htmlFor: "newPassword",
    name: "newPassword",
    placeholder: "Introduceți parola nouă",
  },
  {
    label: "Repetă parola nouă",
    htmlFor: "newRepeatPassword",
    name: "newRepeatPassword",
    placeholder: "Introduceți din nou parola nouă",
  },
] as const;

type Props = {
  setIsChangePasswordFormOpen: Dispatch<SetStateAction<boolean>>;
};

export default function ChangePasswordForm({
  setIsChangePasswordFormOpen,
}: Props) {
  const methods = useForm<ChangePassword>({
    defaultValues: {
      oldPassword: "",
      newPassword: "",
      newRepeatPassword: "",
    },
    resolver: zodResolver(changePasswordSchema),
  });

  const [isLoading, startTransition] = useTransition();

  const {
    formState: { errors },
  } = methods;

  const onSubmit: SubmitHandler<ChangePassword> = (data) => {
    startTransition(async () => {
      try {
        const { error } = await authClient.changePassword({
          newPassword: data.newPassword.trim(),
          currentPassword: data.oldPassword.trim(),
        });

        if (error) {
          throw new Error("Nu s-a putut schimba parola!");
        }

        setIsChangePasswordFormOpen(false);
        toast.success("Parola a fost schimbată cu succes!");
      } catch (error) {
        if (error instanceof Error) {
          toast.error(error.message);
        }
      }
    });
  };

  return (
    <FormProvider {...methods}>
      <div className="w-full xxs:w-5/6 sm:w-md bg-white rounded-xl flex flex-col gap-4 p-4">
        <Button
          variant="empty"
          onClick={() => setIsChangePasswordFormOpen(false)}
          className="*:stroke-3 text-lg w-8 h-8 border-2 border-primary text-primary shrink-0 flex items-center justify-center rounded-full self-end"
        >
          <Icon name="xMark" />
        </Button>
        <h2 className="text-lg font-semibold">Editare informații personale</h2>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-2 mb-2">
            {inputs.map(({ label, htmlFor, name, placeholder }) => (
              <HidePasswordInput
                key={name}
                name={name}
                label={label}
                htmlFor={htmlFor}
                placeholder={placeholder}
                error={errors[name]?.message}
              />
            ))}
          </div>
          <Button type="submit" disabled={isLoading}>
            Salvează
          </Button>
        </form>
      </div>
    </FormProvider>
  );
}
