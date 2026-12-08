"use client";

import type { ReactNode } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

/** Fired on window to open the quiz. OnboardingLauncher listens for it. */
export const OPEN_QUIZ_EVENT = "aakrin:open-quiz";
/** Attribute on buttons that open the quiz (set below), so its code can start loading on hover or focus. */
export const OPENS_QUIZ_ATTRIBUTE = "data-opens-quiz";

export type OpenQuizDetail = { placement: string };

type EnquireButtonProps = {
  placement: string;
  event?: AnalyticsEvent;
  className?: string;
  children: ReactNode;
};

export function EnquireButton({ placement, event, className, children }: EnquireButtonProps) {
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      data-opens-quiz=""
      className={className}
      onClick={() => {
        if (event) track(event, { placement });
        window.dispatchEvent(
          new CustomEvent<OpenQuizDetail>(OPEN_QUIZ_EVENT, { detail: { placement } }),
        );
      }}
    >
      {children}
    </button>
  );
}
