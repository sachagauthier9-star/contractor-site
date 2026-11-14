import Script from "next/script";
import AttributionTracker from "./AttributionTracker";

// IDs come from environment variables (see the setup notes). Anything that doesn't
// look like a real ID is ignored, so nothing odd ends up in the page's script.
const gaId = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "")
  ? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID
  : undefined;
const adsId = /^AW-[0-9]+$/.test(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "")
  ? process.env.NEXT_PUBLIC_GOOGLE_ADS_ID
  : undefined;

export default function Analytics() {
  const loaderId = gaId ?? adsId;
  // Only track the live site, never local development.
  const enabled = process.env.NODE_ENV === "production" && Boolean(loaderId);

  return (
    <>
      <AttributionTracker />
      {enabled && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${loaderId}`}
            strategy="afterInteractive"
          />
          <Script id="google-tag-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
${gaId ? `gtag('config', '${gaId}');` : ""}
${adsId ? `gtag('config', '${adsId}');` : ""}`}
          </Script>
        </>
      )}
    </>
  );
}
