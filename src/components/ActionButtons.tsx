import { Button } from "./ui/button";
import { Spinner } from "./ui/spinner";

interface ActionButtonsProps {
  onRefresh: () => void;
  onRegenerate: () => void;
  onCopy: () => void;
  disabled: boolean;
  loading?: boolean;
  regenerating?: boolean;
}

export function ActionButtons({
  onRefresh,
  onRegenerate,
  onCopy,
  disabled,
  loading = false,
  regenerating = false,
}: ActionButtonsProps) {
  return (
    <div className="flex flex-col gap-2">
      <Button
        onClick={onRegenerate}
        disabled={disabled || regenerating}
        className="w-full"
        variant="outline"
      >
        {regenerating ? (
          <>
            <Spinner size="sm" className="mr-2" />
            Regenerating...
          </>
        ) : (
          "Regenerate Reply"
        )}
      </Button>

      <Button
        onClick={onCopy}
        disabled={disabled}
        className="w-full"
        variant="secondary"
      >
        Copy to Clipboard
      </Button>

      <Button
        onClick={onRefresh}
        className="w-full"
        variant="outline"
        disabled={loading}
      >
        {loading ? (
          <>
            <Spinner size="sm" className="mr-2" />
            Refreshing...
          </>
        ) : (
          "Refresh Data"
        )}
      </Button>
    </div>
  );
}
