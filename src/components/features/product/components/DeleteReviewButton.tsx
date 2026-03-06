import { useState } from "react";

import Button from "@/components/common/Button";
import ConfirmationModal from "@/components/common/ConfirmationModal";
import Icon from "@/components/common/Icon";

type Props = {
  isLoading: boolean;
  deleteProductReview: () => void;
};

export default function DeleteReviewButton({
  isLoading,
  deleteProductReview,
}: Props) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <>
      <Button
        variant="empty"
        disabled={isLoading}
        onClick={() => setIsOpen(true)}
        className="text-error text-lg"
      >
        <Icon name="trash" />
      </Button>
      {isOpen && (
        <ConfirmationModal
          title="Ești sigur că vrei să elimini această recenzie?"
          description="După confirmare, recenzia va fi eliminată definitiv."
          aproveText="Da, sunt sigur"
          rejectText="Anulează"
          onAprove={deleteProductReview}
          onReject={() => setIsOpen(false)}
          isLoading={isLoading}
        />
      )}
    </>
  );
}
