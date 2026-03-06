import CustomLink from "@/components/common/CustomLink";

export default function NotFound() {
  return (
    <div className="h-screen flex items-center justify-center p-4">
      <div className="flex flex-col gap-4">
        <h2 className="text-xl sm:text-2xl font-bold">
          Ups… Pagina nu a fost găsită!
        </h2>
        <p className="font-medium text-zinc-400">
          Se pare că pagina pe care o cauți nu există sau a fost mutată.
        </p>
        <CustomLink
          href="/"
          className="w-full text-center xxxs:w-auto xxxs:self-start"
        >
          Înapoi acasă
        </CustomLink>
      </div>
    </div>
  );
}
