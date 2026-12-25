type Props = { eyebrow: string; headline: string; accent: string };

export function SectionHeading({ eyebrow, headline, accent }: Props) {
  return (
    <div className="flex flex-col gap-gutter-sm">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="flex flex-col text-balance">
        <span className="text-heading">{headline}</span>{' '}
        <span className="font-accent text-heading italic text-primary">{accent}</span>
      </h2>
    </div>
  );
}
