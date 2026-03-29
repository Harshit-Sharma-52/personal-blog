import Link from "next/link";
import Container from "@/components/layout/container";

type NewsletterSuccessPageProps = {
  searchParams: Promise<{
    email?: string;
  }>;
};

export default async function NewsletterSuccessPage({
  searchParams,
}: NewsletterSuccessPageProps) {
  const { email } = await searchParams;

  return (
    <Container className="py-20 sm:py-24">
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-[var(--border)] bg-[var(--background)] p-8 sm:p-10">
        <div className="space-y-6">
          <p className="text-sm font-medium text-[var(--muted-foreground)]">
            Subscription confirmed
          </p>

          <div className="space-y-3">
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              You are on the list.
            </h1>
            <p className="text-base leading-7 text-[var(--muted-foreground)]">
              {email
                ? `A confirmation flow was started for ${email}.`
                : "Your subscription request has been received."}
            </p>
            <p className="text-base leading-7 text-[var(--muted-foreground)]">
              In a production version, this would connect to a real email
              provider or CMS form endpoint.
            </p>
          </div>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full bg-[var(--foreground)] px-5 py-3 text-sm font-medium text-[var(--background)] transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foreground)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--background)]"
          >
            Back to homepage
          </Link>
        </div>
      </div>
    </Container>
  );
}