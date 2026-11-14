import type { Metadata } from "next";
import Link from "next/link";
import LeadTracker from "../components/LeadTracker";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Thanks for contacting White Pine Construction. We'll be in touch shortly.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <main className="min-h-[60vh] bg-slate-50 text-slate-900 font-sans flex items-center justify-center px-6 py-20">
      <LeadTracker />
      <div className="max-w-xl text-center space-y-6">
        <div
          className="mx-auto w-16 h-16 rounded-full bg-[#15933a] text-white flex items-center justify-center text-3xl"
          aria-hidden="true"
        >
          ✓
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight">Thank You!</h1>
        <p className="text-lg text-slate-600">
          Your estimate request has been sent. We&apos;ll review your project details and get back to
          you shortly.
        </p>
        <p className="text-slate-600">
          Need to reach us sooner? Call{" "}
          <a href="tel:+16138676044" className="font-semibold text-[#15933a] hover:underline">
            (613) 867-6044
          </a>
          .
        </p>
        <Link
          href="/"
          className="inline-block bg-[#15933a] hover:bg-[#1fd655] text-slate-950 font-bold px-6 py-3 rounded-lg transition shadow-md"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
