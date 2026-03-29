import Link from "next/link";
import Container from "@/components/layout/container";

export default function NotFoundPage() {
  return (
    <Container className="py-20 sm:py-24">
      <div className="mx-auto flex max-w-2xl flex-col items-start gap-6 rounded-[2rem] border border-[var(--border)] bg-[var(--background)] p-8 sm:p-10">
        <p className="text-sm font-medium text-[var(--muted-foreground)]">
          404
        </p>

        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            This article could not be found.
          </h1>
          <p className="text-base leading-7 text-[var(--muted-foreground)]">
            The page may have moved, the link may be broken, or the article may
            not exist yet.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-5 py-3 text-sm font-medium text-[var(--background)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
        >
          Back to homepage
        </Link>
      </div>
    </Container>
  );
}