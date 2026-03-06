import CustomLink from "@/components/common/CustomLink";
import Icon from "@/components/common/Icon";

import { ReviewWithProduct } from "@/lib/types/review";

type Props = {
  reviews: ReviewWithProduct[];
};

export default function TestimonialsSection({ reviews }: Props) {
  const stars = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <section className="px-4 sm:px-8 2xl:px-0 flex flex-col items-center mb-24">
      <h2 className="font-semibold text-lg mb-4">Testimoniale</h2>
      <p className="text-2xl font-semibold text-center mb-8">
        Ne pasă de experiența clienților noștri.
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 w-full">
        {reviews.map(
          ({ id, fullName, content, productName, productSlug, rating }) => (
            <li
              key={id}
              className="rounded-xl p-4 shadow-md shadow-zinc-400 flex flex-col gap-4 overflow-hidden"
            >
              <span className="text-5xl text-blue-500">
                <Icon name="quoteLeft" />
              </span>
              <p className="font-medium text-zinc-700 mb-4">{`"${content}"`}</p>

              <div className="flex flex-col gap-4 mt-auto">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-nowrap">{fullName}</p>

                  <div className="text-lg flex items-center text-yellow-500 self-end lg:self-start xl:self-end">
                    {stars.map((star) => (
                      <span key={star}>
                        {star <= rating ? (
                          <Icon name="filledStar" />
                        ) : (
                          <Icon name="emptyStar" />
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                <CustomLink
                  variant="empty"
                  href={`/products/${productSlug}`}
                  className="text-nowrap border-b border-primary w-min flex items-center gap-1 self-end"
                >
                  <span>{productName}</span>
                  <span>
                    <Icon name="arrowRight" />
                  </span>
                </CustomLink>
              </div>
            </li>
          ),
        )}
      </ul>
    </section>
  );
}
