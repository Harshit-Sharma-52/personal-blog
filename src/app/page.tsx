import Link from "next/link";
import Container from "@/components/layout/container";
import SocialLinks from "@/components/shared/social-links";
import posts from "@/data/data.json";
import type { Post } from "@/types/post";
import { formatDate } from "@/lib/utils/format-date";

export default function HomePage() {
  const blogPosts = posts as Post[];
  const latestPosts = blogPosts.slice(0, 5);

  return (
    <Container>
      <div className="space-y-10 sm:space-y-12">
        <section className="space-y-8">
          <h1 className="text-display-1 mb-16">
            <span className="inline-block border-b-[6px] border-[var(--accent-blue)] leading-none">
              Hi, I’m Paulina 👋
            </span>
          </h1>

          <div className="mt-6 space-y-8 text-body text-[var(--foreground)]">
            <p>
              I’m on a journey to become a front-end web developer. I love
              building little projects, trying out new coding techniques, and
              sharing what I learn along the way. When I’m not at my desk,
              you’ll find me reading, hiking through the mountains, or
              challenging myself on rock-climbing walls.
            </p>

            <div></div>

            <p>
              I started this blog to document my progress, keep myself
              accountable, and hopefully inspire anyone else who’s learning to
              code. Welcome to my corner of the internet, and thanks for
              stopping by!
            </p>
          </div>

          <SocialLinks />
        </section>

        <hr className="border-0 border-t border-[var(--border)]" />

        <section className="space-y-8">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-display-2">Latest Articles</h2>
            <span className="h-[3px] w-10 rounded-full bg-[var(--accent-blue)]" />
          </div>

          <div className="space-y-6">
            {latestPosts.map((post) => (
              <article key={post.slug} className="space-y-1.5">
                <Link
                  href={`/blog/${post.slug}`}
                  className="block max-w-2xl text-title-1 transition-opacity hover:opacity-80"
                >
                  {post.title}
                </Link>

                <p className="text-meta italic text-[var(--muted-foreground)]">
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </p>
              </article>
            ))}
          </div>

          <Link
            href="/blog"
            className="inline-block pt-1 text-body underline decoration-[var(--accent-blue)] decoration-2 underline-offset-4"
          >
            View all articles
          </Link>
        </section>
      </div>
    </Container>
  );
}