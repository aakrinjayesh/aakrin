"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/cn";

type TocItem = { id: string; label: string };

// "On this page" for articles. Desktop: a slim sticky rail with its own scroll area (so it never
// gets stuck taller than the screen) that highlights the section being read. Mobile: a collapsed
// <details> list above the article. Plain anchor links, so it works without JavaScript; the
// script only adds the highlight.

// Matches the article headings' scroll-mt-28 (7rem) plus a little slack
const ACTIVE_OFFSET = 140;

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | undefined>(undefined);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      let current: string | undefined;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= ACTIVE_OFFSET) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ids]);

  return active;
}

export function ArticleToc({ items, title }: { items: readonly TocItem[]; title: string }) {
  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const active = useActiveSection(ids);

  const links = (
    <ol className="grid border-l border-line text-sm">
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "-ml-px block border-l-2 py-1.5 pr-2 pl-4 leading-snug no-underline transition-colors",
                isActive
                  ? "border-accent font-medium text-ink"
                  : "border-transparent text-muted hover:border-line hover:text-ink",
              )}
            >
              {item.label}
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <details className="group rounded-card border border-line bg-canvas lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 font-mono text-[0.75rem] tracking-[0.06em] text-muted uppercase [&::-webkit-details-marker]:hidden">
          {title}
          <span aria-hidden className="text-base transition-transform group-open:rotate-45">
            +
          </span>
        </summary>
        <nav aria-label={title} className="px-4 pb-4">
          {links}
        </nav>
      </details>

      <nav
        aria-label={title}
        className="sticky top-28 hidden max-h-[calc(100dvh-9rem)] self-start overflow-y-auto overscroll-contain pb-4 lg:block"
      >
        <p className="mb-3 font-mono text-[0.75rem] tracking-[0.06em] text-muted uppercase">
          {title}
        </p>
        {links}
      </nav>
    </>
  );
}
