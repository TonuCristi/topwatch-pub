import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";

export default function SeeProductsSection() {
  return (
    <section className="bg-section-gradient 2xl:rounded-b-xl bg-center bg-cover bg-no-repeat flex items-center h-24 mb-24">
      <div className="flex items-center justify-between gap-2 flex-col xxs:flex-row p-4 sm:p-8 w-full">
        <h2 className="text-white font-semibold text-lg">Cauți un model?</h2>
        <CustomLink
          size="auto"
          variant="empty"
          href="/products"
          prefetch
          className="py-2 px-4 flex justify-center items-center gap-1 font-bold border-2 text-white border-white active:bg-zinc-100/10 hover:bg-zinc-100/10 transition-all rounded-md"
        >
          <span>Vezi toate modelele</span>
          <span className="text-lg">
            <Icon name="arrowRight" />
          </span>
        </CustomLink>
      </div>
    </section>
  );
}
