import Link from "next/link";
import type { Post } from "@/types/post";
import { formatDate } from "@/lib/utils/format-date";

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  return (
    <article className="border-t border-[var(--border)] py-6 sm:py-8">
      <Link
        href={`/blog/${post.slug}`}
        className="group block space-y-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--foreground)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--background)]"
      >
        <h3 className="text-title-1 transition-colors group-hover:text-[var(--muted-foreground)]">
          {post.title}
        </h3>
        <p className="text-meta italic text-[var(--muted-foreground)]">
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        </p>
        <p className="text-body text-[var(--foreground)]">{post.description}</p>
      </Link>
    </article>
  );
}
