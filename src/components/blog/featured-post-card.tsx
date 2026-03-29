import Link from "next/link";
import type { Post } from "@/types/post";
import PostMeta from "./post-meta";
import { getReadingTime } from "@/lib/utils/reading-time";

type FeaturedPostCardProps = {
  post: Post;
};

export default function FeaturedPostCard({ post }: FeaturedPostCardProps) {
  return (
    <article className="group overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--background)] transition-shadow duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)]">
      <Link
        href={`/blog/${post.slug}`}
        className="block p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foreground)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)] sm:p-8"
      >
        <div className="space-y-5">
          <div className="space-y-3">
            <h3 className="text-title-1 transition-colors group-hover:text-(--muted-foreground)">
              {post.title}
            </h3>
            <p className="text-body max-w-2xl text-(--foreground)">
              {post.description}
            </p>
          </div>

          <PostMeta
            publishedAt={post.publishedAt}
            readingTime={getReadingTime(post.content)}
          />
        </div>
      </Link>
    </article>
  );
}