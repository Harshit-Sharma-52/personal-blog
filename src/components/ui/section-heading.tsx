type Props = {
  title: string;
  intro?: string;
};

export default function SectionHeading({ title, intro }: Props) {
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <h2 className="text-display-2">{title}</h2>
        <span className="h-[3px] w-10 rounded-full bg-[var(--accent-blue)]" />
      </div>

      {intro ? (
        <p className="max-w-[38rem] text-body text-[var(--foreground)]">
          {intro}
        </p>
      ) : null}
    </div>
  );
}
