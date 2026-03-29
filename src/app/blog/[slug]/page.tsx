import { notFound } from "next/navigation";
import Container from "@/components/layout/container";
import PostMeta from "@/components/blog/post-meta";
import PostBody from "@/components/blog/post-body";
import posts from "@/data/data.json";
import type { Post } from "@/types/post";
import { getReadingTime } from "@/lib/utils/reading-time";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

const allPosts = posts as Post[];

export async function generateStaticParams() {
  return allPosts.map((post) => ({
    slug: post.slug,
  }));
}

export default async function BlogPostPage({
  params,
}: BlogPostPageProps) {
  const { slug } = await params;

  const post = allPosts.find((entry) => entry.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <article>
      <Container className="py-6 sm:py-8">
        <div className="mx-auto max-w-[42rem] space-y-8 sm:space-y-10">
          <header className="space-y-3">
            <h1 className="text-display-1 text-balance">
              {post.title}
            </h1>

            <p className="max-w-[38rem] text-body text-[var(--foreground)]">
              {post.description}
            </p>

            <PostMeta
              publishedAt={post.publishedAt}
              readingTime={getReadingTime(post.content)}
            />
          </header>

          <PostBody content={post.content} />
        </div>
      </Container>
    </article>
  );
}