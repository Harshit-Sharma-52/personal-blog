"use client";

import PostCard from "@/components/blog/post-card";
import SectionHeading from "@/components/ui/section-heading";
import { StaggerGroup, StaggerItem } from "@/components/ui/stagger-group";
import type { Post } from "@/types/post";

type ArticlesSectionProps = {
  posts: Post[];
};

export default function ArticlesSection({ posts }: ArticlesSectionProps) {
  return (
    <section className="space-y-8">
      <SectionHeading title="My Articles" />

      <StaggerGroup>
        {posts.map((post) => (
          <StaggerItem key={post.slug}>
            <PostCard post={post} />
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
