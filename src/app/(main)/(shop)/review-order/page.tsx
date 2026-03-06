import ReviewOrderClient from "@/components/features/review-order/components/ReviewOrderClient";
import ReviewOrderServer from "@/components/features/review-order/components/ReviewOrderServer";

import { getSession } from "@/lib/actions/user/session";

export const metadata = {
  title: "Finalizare comandă - TopWatch.md",
  description: "Completează datele și finalizează comanda.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function ReviewOrderPage() {
  const session = await getSession();

  if (session) return <ReviewOrderServer />;

  return <ReviewOrderClient />;
}
