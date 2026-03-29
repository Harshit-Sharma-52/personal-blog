import Link from "next/link";
import Container from "@/components/layout/container";
import posts from "@/data/data.json";
import type { Post } from "@/types/post";
import { formatDate } from "@/lib/utils/format-date";

export default function BlogPage() {
  const blogPosts = posts as Post[];

  return (
    <Container>
      <div className="space-y-8 sm:space-y-10">
        <section className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-display-2">My Articles</h1>
            <span className="h-[3px] w-10 rounded-full bg-[var(--accent-blue)]" />
          </div>

          <p className="max-w-[40rem] text-body text-[var(--foreground)]">
            Below are all my recent blog posts. Click on any title to read the
            full article.
          </p>
        </section>

        <section className="border-t border-[var(--border)]">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="border-b border-[var(--border)] py-6 sm:py-8"
            >
              <div className="max-w-[42rem] space-y-3">
                <Link
                  href={`/blog/${post.slug}`}
                  className="block text-title-1 transition-opacity hover:opacity-80"
                >
                  {post.title}
                </Link>

                <p className="text-meta italic text-[var(--muted-foreground)]">
                  {formatDate(post.publishedAt)}
                </p>

                <p className="text-body text-[var(--foreground)]">
                  {post.description}
                </p>
              </div>
            </article>
          ))}
        </section>
      </div>
    </Container>
  );
}