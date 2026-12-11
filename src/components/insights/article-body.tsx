import { RichText } from "@/components/ui/rich-text";
import { cn } from "@/lib/cn";
import type { Block } from "@/content/insights";

// Article body: semantic HTML for each content block (docs/13-CONTENT-PLAYBOOK.md §7, §11).
// Server-rendered, so the full text is in the exported HTML for search engines and AI crawlers.

const linkClass = "font-medium";

export function ArticleBody({ blocks }: { blocks: readonly Block[] }) {
  return (
    // Long-form reading size: a little larger and airier than the marketing pages' body text
    <div className="grid gap-5 text-[1.125rem] leading-[1.75] text-body">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <h2 key={i} id={block.id} className="mt-8 scroll-mt-28 text-xl first:mt-0">
                {block.text}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="mt-2 text-lg">
                {block.text}
              </h3>
            );
          case "p":
            return (
              <p key={i}>
                <RichText parts={block.parts} linkClassName={linkClass} />
              </p>
            );
          case "ul":
          case "ol": {
            const List = block.type;
            return (
              <List
                key={i}
                className={
                  block.type === "ul"
                    ? "grid list-disc gap-2 pl-6 marker:text-accent"
                    : "grid list-decimal gap-2 pl-6 marker:font-semibold marker:text-accent-strong"
                }
              >
                {block.items.map((item, j) => (
                  <li key={j} className="pl-1">
                    <RichText parts={item} linkClassName={linkClass} />
                  </li>
                ))}
              </List>
            );
          }
          case "table":
            return (
              // Scrolls sideways on narrow screens instead of squashing the columns
              <div
                key={i}
                className="overflow-x-auto rounded-card border border-line bg-surface"
                role="region"
                aria-label={block.caption}
                tabIndex={0}
              >
                <table
                  className={cn(
                    "w-full border-collapse text-left text-sm",
                    // 3+ columns scroll on phones; 2 columns wrap instead
                    block.head.length > 2 && "min-w-[32rem]",
                  )}
                >
                  <caption className="sr-only">{block.caption}</caption>
                  <thead>
                    <tr>
                      {block.head.map((cell) => (
                        <th
                          key={cell}
                          scope="col"
                          className="border-b border-line bg-canvas px-4 py-3 font-semibold text-ink"
                        >
                          {cell}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r} className="border-b border-line last:border-b-0">
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row" className="px-4 py-3 font-medium text-ink">
                              <RichText parts={cell} linkClassName={linkClass} />
                            </th>
                          ) : (
                            <td key={c} className="px-4 py-3 align-top">
                              <RichText parts={cell} linkClassName={linkClass} />
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "note":
            return (
              <p
                key={i}
                className="rounded-card border border-accent/35 bg-accent-tint/60 px-5 py-4 text-ink"
              >
                <RichText parts={block.parts} linkClassName={linkClass} />
              </p>
            );
        }
      })}
    </div>
  );
}
