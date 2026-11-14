"use client";

import { useEffect } from "react";
import { captureAttribution, trackEvent } from "../lib/tracking";

// Saves ad campaign tags on every page and records phone and email link clicks.
export default function AttributionTracker() {
  useEffect(() => {
    captureAttribution();

    function handleClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href");
      if (!href) return;

      if (href.startsWith("tel:")) {
        trackEvent("phone_click", { link_url: href, page_path: window.location.pathname });
      } else if (href.startsWith("mailto:")) {
        trackEvent("email_click", { link_url: href, page_path: window.location.pathname });
      }
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
