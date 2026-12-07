import Link from "next/link";
import type { Inline } from "@/content/types";
import { cn } from "@/lib/cn";

const linkClass = "font-semibold text-accent-strong underline underline-offset-4";

/**
 * Renders content copy that may contain links. Site paths use next/link; external URLs open in a
 * new tab (announced to screen readers); mailto/tel links stay plain anchors.
 */
export function RichText({
  parts,
  linkClassName,
}: {
  parts: readonly Inline[];
  linkClassName?: string;
}) {
  return parts.map((part, i) => {
    if (typeof part === "string") return part;
    const className = cn(linkClass, linkClassName);
    if (part.href.startsWith("/")) {
      return (
        <Link key={i} href={part.href} className={className}>
          {part.label}
        </Link>
      );
    }
    const external = part.href.startsWith("http");
    return (
      <a
        key={i}
        href={part.href}
        className={className}
        {...(external ? { target: "_blank", rel: "noopener" } : {})}
      >
        {part.label}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  });
}
