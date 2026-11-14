"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { sendContactEmail } from "../actions";
import { getAttribution, markLeadPending } from "../lib/tracking";

export default function ContactForm() {
  const router = useRouter();
  const [status, setStatus] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setStatus("loading");
    setErrorMessage(null);

    // Send along which ad/campaign brought the visitor and which page the form was on.
    const tracking = { ...getAttribution(), form_page: window.location.pathname };
    for (const [key, value] of Object.entries(tracking)) {
      formData.set(key, value);
    }

    const result = await sendContactEmail(formData);

    if (result.success) {
      setStatus("success");
      if (result.lead) markLeadPending();
      router.push("/thank-you");
    } else {
      setStatus("error");
      setErrorMessage(result.error ?? null);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      {/* Honeypot field: hidden from visitors, catches spam bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Full Name</label>
        <input
          type="text"
          name="name"
          maxLength={100}
          required
          className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Email Address</label>
        <input
          type="email"
          name="email"
          maxLength={254}
          required
          className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Phone Number</label>
        <input
          type="tel"
          name="phone"
          maxLength={30}
          className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Type of Project</label>
        <select
          name="projectType"
          className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
        >
          <option>Kitchen Renovation</option>
          <option>Bathroom Renovation</option>
          <option>Basement Finishing</option>
          <option>Accent Walls</option>
          <option>General Contracting</option>
          <option>Painting Services</option>
          <option>Questions</option>
          <option>Other</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Project Details</label>
        <textarea
          name="message"
          maxLength={5000}
          rows={5}
          required
          placeholder="Tell us about your project..."
          className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <button
        type="submit"
        disabled={status === "loading" || status === "success"}
        className="w-full bg-[#15933a] hover:bg-[#1fd655] text-slate-950 font-semibold py-3 rounded-lg transition disabled:opacity-50"
      >
        {status === "loading" ? "Sending..." : "Request Free Estimate"}
      </button>

      <p className="text-xs text-slate-500 text-center">
        By submitting, you agree to our{" "}
        <Link href="/privacy-policy" className="underline hover:text-slate-700">
          Privacy Policy
        </Link>
        .
      </p>

      {status === "success" && (
        <p className="text-green-600 font-medium text-center mt-3">
          Thank you! Your estimate request has been sent.
        </p>
      )}
      {status === "error" && (
        <p className="text-red-600 font-medium text-center mt-3">
          {errorMessage ?? "Something went wrong. Please try again or email us directly."}
        </p>
      )}
    </form>
  );
}