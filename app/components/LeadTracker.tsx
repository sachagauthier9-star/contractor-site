"use client";

import { useEffect } from "react";
import { consumeLeadPending, trackLead } from "../lib/tracking";

// Counts one lead when someone lands here right after sending the contact form.
export default function LeadTracker() {
  useEffect(() => {
    if (consumeLeadPending()) {
      trackLead();
    }
  }, []);

  return null;
}
