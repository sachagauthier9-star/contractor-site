import type { Metadata } from "next";
import HomePage from "./HomePage";
import GoogleReviews from "./components/GoogleReviews";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Page() {
  return <HomePage reviewsSection={<GoogleReviews />} />;
}
