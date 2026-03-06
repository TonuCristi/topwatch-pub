import RegisterForm from "@/components/features/authentication/components/RegisterForm";
import AuthHeader from "@/components/features/authentication/components/AuthHeader";
import AuthContainer from "@/components/features/authentication/components/AuthContainer";
import AuthTitle from "@/components/features/authentication/components/AuthTitle";
import CustomLink from "@/components/common/CustomLink";

export const metadata = {
  title: "Înregistrare - TopWatch.md",
  description: "Creează un cont nou pentru a putea plasa comenzi rapid.",
};

export default function LoginPage() {
  return (
    <AuthContainer>
      <AuthHeader />
      <div className="flex flex-col w-full xs:w-sm">
        <AuthTitle>Înregistrează-te</AuthTitle>
        <p className="font-medium text-zinc-400 mb-6 xs:mb-8 flex items-center gap-1">
          <span>Ai deja cont?</span>
          <CustomLink href="/login" variant="empty" className="text-primary">
            Logare
          </CustomLink>
        </p>
        <div className="mb-3">
          <RegisterForm />
        </div>
        <p className="text-center text-zinc-600 text-xs font-medium">
          Prin crearea contului, accepți Termenii și Politica de
          confidențialitate
        </p>
      </div>
    </AuthContainer>
  );
}
