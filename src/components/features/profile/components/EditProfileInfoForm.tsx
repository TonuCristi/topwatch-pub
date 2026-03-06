import { Dispatch, SetStateAction, useTransition } from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";
import InputContainer from "@/components/common/input/InputContainer";
import Label from "@/components/common/input/Label";
import Input from "@/components/common/input/Input";
import Message from "@/components/common/Message";

import { UserPersonalInfo } from "@/lib/types/user";
import { authClient } from "@/lib/auth/auth-client";
import { editUserPersonalInfoSchema } from "@/lib/validators/editUserPersonalInfo.schema";

const inputs = [
  {
    label: "Nume complet",
    htmlFor: "name",
    name: "name",
    type: "text",
    placeholder: "Introduceți numele complet",
  },
  // {
  //   label: "Email",
  //   htmlFor: "email",
  //   name: "email",
  //   type: "text",
  //   placeholder: "Introduceți adresa de email",
  //   icon: <Icon name="paperPlane" />,
  // },
  // {
  //   label: "Număr de telefon",
  //   htmlFor: "phoneNumber",
  //   name: "phoneNumber",
  //   type: "tel",
  //   placeholder: "Introduceți numărul de telefon",
  // },
] as const;

type Props = {
  setIsEditFormOpen: Dispatch<SetStateAction<boolean>>;
};

export default function EditProfileInfoForm({ setIsEditFormOpen }: Props) {
  const { data } = authClient.useSession();

  const methods = useForm<UserPersonalInfo>({
    defaultValues: {
      name: data ? data.user.name : "",
      // email: data ? data.user.email : "",
    },
    resolver: zodResolver(editUserPersonalInfoSchema),
  });

  const [isLoading, startTransition] = useTransition();

  const {
    formState: { errors },
  } = methods;

  const onSubmit: SubmitHandler<UserPersonalInfo> = (data) => {
    startTransition(async () => {
      try {
        const { error } = await authClient.updateUser({
          name: data.name,
        });

        if (error) {
          throw new Error("Nu s-au putut salva modificările!");
        }

        toast.success("Datele contului au fost actualizate cu succes!");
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
          onClick={() => setIsEditFormOpen(false)}
          className="*:stroke-3 text-lg w-8 h-8 border-2 border-primary text-primary shrink-0 flex items-center justify-center rounded-full self-end"
        >
          <Icon name="xMark" />
        </Button>
        <h2 className="text-lg font-semibold">Editare informații personale</h2>
        <form onSubmit={methods.handleSubmit(onSubmit)}>
          <div className="flex flex-col gap-2 mb-2">
            {inputs.map(({ label, htmlFor, name, type, placeholder }) => (
              <InputContainer key={name}>
                <Label htmlFor={htmlFor}>{label}</Label>
                <Input
                  id={htmlFor}
                  name={name}
                  type={type}
                  placeholder={placeholder}
                />
                {errors[name] && errors[name].message && (
                  <Message variant="error">{errors[name].message}</Message>
                )}
              </InputContainer>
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
