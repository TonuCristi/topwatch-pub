import Pagination from "@/components/common/pagination/Pagination";
import ReviewCard from "@/components/features/admin/components/reviews/ReviewCard";
import { getReviewsAdmin } from "@/lib/actions/admin/getReviewsAdmin";

import { REVIEWS_ADMIN_PER_PAGE } from "@/lib/constants";

export const metadata = {
  title: "Admin recenzii - TopWatch.md",
  description:
    "Vizualizarea recenziilor utilizatorilor și a feedback-ului asociat produselor.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ReviewsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const queryParams = await searchParams;

  const page = queryParams.page;

  const { reviews, pagesCount, error } = await getReviewsAdmin(
    page ? Number(page) : 1,
    REVIEWS_ADMIN_PER_PAGE,
  );

  if (error) {
    return <div className="font-medium text-gray-400">{error}</div>;
  }

  if (!pagesCount) {
    return <p className="font-medium text-gray-400">Nu există recenzii.</p>;
  }

  return (
    <div className="flex flex-col gap-8">
      <ul className="flex flex-col gap-4">
        {reviews.map((review) => (
          <li key={review.id}>
            <ReviewCard review={review} />
          </li>
        ))}
      </ul>
      {pagesCount > 1 && (
        <div className="self-center">
          <Pagination pagesCount={pagesCount} />
        </div>
      )}
    </div>
  );
}
