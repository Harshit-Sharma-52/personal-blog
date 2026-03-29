import { Github, Twitter } from "lucide-react";

const iconButtonClass =
  "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--border)] bg-[var(--background)] text-[var(--foreground)] transition-colors hover:bg-[var(--muted)]";

type Props = {
  className?: string;
};

export default function SocialLinks({ className }: Props) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className ?? ""}`}>
      <a
        href="https://github.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className={iconButtonClass}
      >
        <Github size={18} />
      </a>
      <a
        href="https://twitter.com"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Twitter"
        className={iconButtonClass}
      >
        <Twitter size={18} />
      </a>
    </div>
  );
}
