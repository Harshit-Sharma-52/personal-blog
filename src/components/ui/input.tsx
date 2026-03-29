import { cn } from "@/lib/utils/cn";

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean;
};

export default function Input({
  className,
  hasError = false,
  ...props
}: InputProps) {
  return (
    <input
      className={cn(
        "w-full rounded-2xl border bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] outline-none transition-colors",
        hasError
          ? "border-red-500 focus:border-red-500"
          : "border-[var(--border)] focus:border-[var(--foreground)]",
        className
      )}
      {...props}
    />
  );
}