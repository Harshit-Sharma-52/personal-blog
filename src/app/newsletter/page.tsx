import Container from "@/components/layout/container";
import NewsletterForm from "@/components/blog/newsletter-form";

export default function NewsletterPage() {
  return (
    <Container className="py-6 sm:py-8">
      <div className="max-w-[42rem] space-y-8 sm:space-y-10">
        <section className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-2">Newsletter</h1>
            <span className="h-[3px] w-10 rounded-full bg-[var(--accent-blue)]" />
          </div>

          <p className="max-w-[38rem] text-body text-[var(--foreground)]">
            Subscribe to get occasional notes on coding, learning, creativity,
            and the small lessons I pick up along the way.
          </p>
        </section>

        <section className="max-w-[32rem]">
          <NewsletterForm />
        </section>
      </div>
    </Container>
  );
}