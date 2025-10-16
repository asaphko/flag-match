import { Button } from "@/components/ui/button";
import { X, Check, SkipForward } from "lucide-react";

interface ActionButtonsProps {
  onReject: () => void;
  onApprove: () => void;
  onSkip: () => void;
  disabled?: boolean;
}

export const ActionButtons = ({ onReject, onApprove, onSkip, disabled }: ActionButtonsProps) => {
  return (
    <div className="flex justify-center items-center gap-6 mt-8">
      <Button
        onClick={onReject}
        disabled={disabled}
        size="lg"
        className="rounded-full w-16 h-16 bg-reject hover:bg-reject/90 text-reject-foreground shadow-lg hover:scale-110 transition-transform"
      >
        <X className="w-8 h-8" />
      </Button>

      <Button
        onClick={onSkip}
        disabled={disabled}
        size="lg"
        className="rounded-full w-16 h-16 bg-skip hover:bg-skip/90 text-skip-foreground shadow-lg hover:scale-110 transition-transform"
      >
        <SkipForward className="w-6 h-6" />
      </Button>

      <Button
        onClick={onApprove}
        disabled={disabled}
        size="lg"
        className="rounded-full w-16 h-16 bg-approve hover:bg-approve/90 text-approve-foreground shadow-lg hover:scale-110 transition-transform"
      >
        <Check className="w-8 h-8" />
      </Button>
    </div>
  );
};
