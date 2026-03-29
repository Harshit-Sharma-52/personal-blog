export function getReadingTime(content: string | undefined): string | undefined {
  if (!content?.trim()) return undefined;

  const words = content.trim().split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return `${minutes} min read`;
}
