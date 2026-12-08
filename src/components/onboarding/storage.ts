// Shared by the onboarding component and the inline pre-paint script in the root layout.

/**
 * Set once a visitor skips, closes or completes the onboarding. It only decides whether
 * reopening it from a button later in the visit plays the full fly-in.
 */
export const ONBOARDING_SEEN_KEY = "aakrin_onboarding_seen_v1";
export const ONBOARDING_SOUND_KEY = "aakrin_onboarding_sound";
/** Added to <html> before first paint when the onboarding should open on load. */
export const ONBOARDING_PENDING_CLASS = "onb-pending";

/** The onboarding page. Pages are exported with a trailing slash (/start/), so accept both. */
export function isStartPath(pathname: string | null): boolean {
  return pathname === "/start" || pathname === "/start/";
}

/** Placement for an onboarding that opens on load (/start, ?onboarding=1). */
export function pageLoadPlacement(): "start_page" | "url" {
  return isStartPath(window.location.pathname) ? "start_page" : "url";
}

/**
 * Runs in <head> before the page paints, so the page never flashes behind the onboarding.
 * Opens on load only at /start and with ?onboarding=1 (links from ads, emails, social posts).
 * Every other page, the homepage included, loads normally for everyone; the onboarding opens
 * when a visitor clicks "Tell us what you need" (product decision 2026-12-08, docs/08-QUIZ.md).
 */
export const onboardingPrePaintScript = `(function(){try{
var p=location.pathname;
if(/[?&]onboarding=1/.test(location.search)||/^\\/start\\/?$/.test(p))document.documentElement.classList.add(${JSON.stringify(ONBOARDING_PENDING_CLASS)});
}catch(e){}})();`;
