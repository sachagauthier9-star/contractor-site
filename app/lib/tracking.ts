// Ad campaign details (UTM tags and click IDs) that get saved when someone lands
// on the site and sent along with the contact form, so each lead shows which ad it came from.
export const ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "msclkid",
  "fbclid",
] as const;

// Extra details sent with the form: where the visitor first landed, where they came from,
// and which page the form was on.
export const TRACKING_FIELDS = [
  ...ATTRIBUTION_KEYS,
  "landing_page",
  "referrer",
  "form_page",
] as const;

const ATTRIBUTION_STORAGE_KEY = "wp_attribution";
const LEAD_PENDING_KEY = "wp_lead_pending";

type Attribution = Record<string, string>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function readStored(): Attribution {
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : {};
  } catch {
    return {};
  }
}

function writeStored(value: Attribution) {
  try {
    sessionStorage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(value));
  } catch {
    // Storage can be blocked (private browsing); tracking just becomes best-effort.
  }
}

// Run on every page load. Saves campaign tags from the URL, keeping the newest ones,
// and remembers the first page and outside site of the visit.
export function captureAttribution() {
  if (typeof window === "undefined") return;

  const stored = readStored();
  const params = new URLSearchParams(window.location.search);
  const fromUrl: Attribution = {};

  for (const key of ATTRIBUTION_KEYS) {
    const value = params.get(key);
    if (value) fromUrl[key] = value.slice(0, 200);
  }

  const next: Attribution = { ...stored };

  if (Object.keys(fromUrl).length > 0) {
    for (const key of ATTRIBUTION_KEYS) delete next[key];
    Object.assign(next, fromUrl);
  }

  if (!next.landing_page) {
    next.landing_page = `${window.location.pathname}${window.location.search}`.slice(0, 300);
  }

  if (!next.referrer && document.referrer) {
    try {
      const referrerUrl = new URL(document.referrer);
      if (referrerUrl.hostname !== window.location.hostname) {
        next.referrer = referrerUrl.hostname;
      }
    } catch {
      // Ignore unparseable referrers.
    }
  }

  writeStored(next);
}

export function getAttribution(): Attribution {
  if (typeof window === "undefined") return {};
  return readStored();
}

export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

// The contact form sets this flag only after a real (non-spam) submission, so the
// thank-you page counts a lead once, not on reloads or when someone opens the URL directly.
export function markLeadPending() {
  try {
    sessionStorage.setItem(LEAD_PENDING_KEY, "1");
  } catch {
    // Ignore blocked storage.
  }
}

export function consumeLeadPending(): boolean {
  try {
    const pending = sessionStorage.getItem(LEAD_PENDING_KEY) === "1";
    sessionStorage.removeItem(LEAD_PENDING_KEY);
    return pending;
  } catch {
    return false;
  }
}

// The Google tag loads shortly after the page does, so a page that records something
// right away (like the thank-you page after a reload) waits briefly for it.
function whenGtagReady(callback: () => void, timeoutMs = 5000) {
  if (typeof window === "undefined") return;

  const start = Date.now();
  const timer = setInterval(() => {
    if (typeof window.gtag === "function") {
      clearInterval(timer);
      callback();
    } else if (Date.now() - start > timeoutMs) {
      clearInterval(timer);
    }
  }, 100);
}

export function trackLead() {
  const attribution = getAttribution();

  whenGtagReady(() => {
    trackEvent("generate_lead", {
      form_name: "estimate_request",
      ...attribution,
    });

    const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
    const adsLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;

    if (adsId && adsLabel) {
      trackEvent("conversion", { send_to: `${adsId}/${adsLabel}` });
    }
  });
}
