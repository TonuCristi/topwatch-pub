import Button from "@/components/common/Button";
import Icon from "@/components/common/Icon";

type Props = {
  isOrderLoading: boolean;
};

export default function PlaceOrderButton({ isOrderLoading }: Props) {
  return (
    <Button
      type="submit"
      disabled={isOrderLoading}
      variant="primary"
      className="py-3 font-bold text-center flex items-center justify-center gap-2"
    >
      <span>Plasează comanda</span>
      <span className="text-xs bg-white text-primary rounded-full w-5 h-5 flex items-center justify-center">
        <Icon name="check" />
      </span>
    </Button>
  );
}
