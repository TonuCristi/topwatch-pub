import Button from "./Button";
import Overlay from "./Overlay";

type Props = {
  onAprove: () => void;
  onReject: () => void;
  title: string;
  aproveText: string;
  rejectText: string;
  isLoading: boolean;
  description?: string;
};

export default function ConfirmationModal({
  onAprove,
  onReject,
  title,
  aproveText,
  rejectText,
  isLoading,
  description,
}: Props) {
  return (
    <Overlay>
      <div className="bg-white rounded-xl p-2 xxxs:p-4 flex flex-col h-36">
        <p className="mb-1 font-semibold">{title}</p>
        <p className="text-zinc-400">{description}</p>

        <div className="grid grid-cols-2 gap-2 mt-auto">
          <Button
            disabled={isLoading}
            onClick={() => onAprove && onAprove()}
            className="text-xs px-1 xxs:text-sm xxs:p-2"
          >
            {aproveText}
          </Button>
          <Button
            disabled={isLoading}
            onClick={() => onReject && onReject()}
            className="text-xs px-1 xxs:text-sm xxs:p-2"
          >
            {rejectText}
          </Button>
        </div>
      </div>
    </Overlay>
  );
}
