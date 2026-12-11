import { insightsPage as copy } from "@/content/pages";

const format = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${iso}T00:00:00Z`));

/** "Published 9 December 2026 · Updated …" with machine-readable <time> elements. */
export function ArticleDate({
  publishedAt,
  updatedAt,
}: {
  publishedAt: string;
  updatedAt?: string;
}) {
  return (
    <p className="text-sm text-muted">
      {copy.published} <time dateTime={publishedAt}>{format(publishedAt)}</time>
      {updatedAt && updatedAt !== publishedAt && (
        <>
          {" · "}
          {copy.updated} <time dateTime={updatedAt}>{format(updatedAt)}</time>
        </>
      )}
    </p>
  );
}
