import { formatDate } from "@/lib/utils/format-date";

type PostMetaProps = {
  publishedAt: string;
  readingTime?: string;
};

export default function PostMeta({
  publishedAt,
  readingTime,
}: PostMetaProps) {
  return (
    <p className="text-meta flex flex-wrap items-center gap-x-2 gap-y-1 italic text-[var(--muted-foreground)]">
      <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>

      {readingTime ? (
        <>
          <span aria-hidden="true">•</span>
          <span>{readingTime}</span>
        </>
      ) : null}
    </p>
  );
}