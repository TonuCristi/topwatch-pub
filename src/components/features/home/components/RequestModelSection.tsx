import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";

export default function RequestModelSection() {
  return (
    <div className="bg-section-gradient bg-center bg-cover bg-no-repeat 2xl:rounded-xl overflow-hidden">
      <div className="h-full w-full flex items-start justify-center flex-col gap-2 p-4 sm:p-8">
        <div className="text-white mb-4">
          <h2 className="text-2xl xs:text-3xl font-bold tracking-wider mb-2">
            Nu găsești modelul dorit?
          </h2>
          <p className="xs:text-lg">
            Îl aducem pentru tine - autentic, rapid, la preț corect.
          </p>
        </div>
        <CustomLink
          variant="secondary"
          size="auto"
          href="tel:+37360189078"
          className="flex items-center gap-1"
        >
          <span>Contactează-ne</span>
          <span className="text-lg">
            <Icon name="phone" />
          </span>
        </CustomLink>
      </div>
    </div>
  );
}
