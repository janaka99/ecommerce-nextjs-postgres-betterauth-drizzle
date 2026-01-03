import { Button } from "../ui/button";
import { LoaderCircle } from "lucide-react";

export default function AuthLoadingButton({
  loading = false,
  disabled = false,
  text = "Submit",
  type = "submit",
}: {
  loading?: boolean;
  disabled?: boolean;
  text: string;
  type?: "button" | "submit" | "reset";
}) {
  return (
    <Button
      type={type}
      variant="accent"
      className="w-full h-12 hite font-medium mt-6"
      disabled={disabled || loading}
    >
      {loading ? <LoaderCircle className="w-5 h-5 animate-spin" /> : text}
    </Button>
  );
}
