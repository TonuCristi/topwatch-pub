import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";

export default function BackLink() {
  return (
    <CustomLink
      variant="empty"
      href="/"
      prefetch
      className="border-primary border-2 transition text-nowrap font-semibold py-2 px-4 xs:px-2 rounded-3xl text-primary flex items-center gap-2 w-full xs:w-auto justify-center"
    >
      <span className="text-lg">
        <Icon name="arrowLeft" />
      </span>
      <span className="xs:hidden sm:block">Înapoi la site</span>
    </CustomLink>
  );
}
