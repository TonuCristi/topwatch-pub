import LoginForm from "@/components/features/authentication/components/LoginForm";
import AuthHeader from "@/components/features/authentication/components/AuthHeader";
import AuthContainer from "@/components/features/authentication/components/AuthContainer";
import AuthTitle from "@/components/features/authentication/components/AuthTitle";

export const metadata = {
  title: "Autentificare - TopWatch.md",
  description:
    "Autentifică-te în contul tău pentru a accesa comenzile și preferințele.",
};

export default function LoginPage() {
  return (
    <AuthContainer>
      <AuthHeader />
      <div className="flex flex-col w-full xs:w-sm">
        <AuthTitle>Bine ai revenit!</AuthTitle>
        <p className="font-medium text-zinc-400 mb-8">
          Autentifică-te în contul tău
        </p>
        <LoginForm />
      </div>
    </AuthContainer>
  );
}
