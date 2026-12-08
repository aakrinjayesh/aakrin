"use client";

import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  EnquireButton,
  OPEN_QUIZ_EVENT,
  OPENS_QUIZ_ATTRIBUTE,
  type OpenQuizDetail,
} from "@/components/cta/enquire-button";
import { buttonClasses } from "@/components/ui/button-styles";
import { ctas } from "@/content/ctas";
import { cn } from "@/lib/cn";
import type { WebToLeadConfig } from "@/lib/leads/config";
import type { OpenRequest } from "./onboarding";
import { isStartPath, ONBOARDING_PENDING_CLASS, pageLoadPlacement } from "./storage";

const loadOnboarding = () => import("./onboarding");
// Nova (engine, voice, artwork) is the largest script on the site, so it is only downloaded
// and run once someone asks for it
const Onboarding = dynamic(() => loadOnboarding().then((mod) => mod.Onboarding), {
  ssr: false,
});

/** How far down the page the corner button appears, clear of the hero's own CTA */
const CORNER_BUTTON_AFTER_PX = 480;

/**
 * Always on the page, and small: listens for "Tell us what you need" and loads the onboarding
 * on the first request. Also opens it on load at /start and with ?onboarding=1 (flagged before
 * first paint by the script in the root layout), and shows the corner button.
 */
export function OnboardingLauncher({ config }: { config: WebToLeadConfig }) {
  const [request, setRequest] = useState<OpenRequest | null>(null);

  useEffect(() => {
    let id = 0;
    const open = (placement: string, pageLoad = false) =>
      setRequest({ id: ++id, placement, pageLoad });

    const frame = document.documentElement.classList.contains(ONBOARDING_PENDING_CLASS)
      ? requestAnimationFrame(() => open(pageLoadPlacement(), true))
      : 0;

    const onOpen = (event: Event) => open((event as CustomEvent<OpenQuizDetail>).detail.placement);

    // Start downloading as soon as a visitor points at (or tabs to) a button that opens it,
    // so it is usually ready by the time they click
    const preload = (event: Event) => {
      if (event.target instanceof Element && event.target.closest(`[${OPENS_QUIZ_ATTRIBUTE}]`)) {
        void loadOnboarding();
        removePreload();
      }
    };
    const removePreload = () => {
      document.removeEventListener("pointerover", preload);
      document.removeEventListener("focusin", preload);
    };

    window.addEventListener(OPEN_QUIZ_EVENT, onOpen);
    document.addEventListener("pointerover", preload, { passive: true });
    document.addEventListener("focusin", preload);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(OPEN_QUIZ_EVENT, onOpen);
      removePreload();
    };
  }, []);

  return (
    <>
      {/* Pre-paint cover: at /start and ?onboarding=1, hides the page until the dialog shows */}
      <div aria-hidden="true" className="onb-cover fixed inset-0 z-[90] hidden" />
      <CornerButton />
      {request && <Onboarding config={config} request={request} />}
    </>
  );
}

/**
 * "Tell us what you need" in the bottom corner, once the visitor has scrolled past the hero.
 * Below the nav breakpoint only: on wide screens the same button is always in the header.
 */
function CornerButton() {
  const pathname = usePathname();
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const update = () => setShown(window.scrollY > CORNER_BUTTON_AFTER_PX);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // /start opens the onboarding by itself
  if (isStartPath(pathname)) return null;

  return (
    <div
      // Hidden from everyone (not only visually) until shown, so it is never a stray tab stop
      inert={!shown}
      className={cn(
        "fixed right-[max(16px,env(safe-area-inset-right))] bottom-[max(16px,env(safe-area-inset-bottom))] z-50 transition-[opacity,translate] duration-300 nav:hidden",
        shown ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <EnquireButton
        placement="corner"
        className={buttonClasses({
          size: "sm",
          className: "rounded-full shadow-[0_14px_34px_-12px_rgba(22,19,29,0.55)]",
        })}
      >
        <PaperPlaneIcon />
        {ctas.enquire.label}
      </EnquireButton>
    </div>
  );
}

/** Nova arrives on a paper plane */
function PaperPlaneIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="size-4 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
    </svg>
  );
}
