import type { Review } from "./reviews";

export type GoogleReviewData = {
  rating: number;
  reviewCount: number;
  reviews: Review[];
};

type PlacesReview = {
  name?: string;
  rating?: number;
  publishTime?: string;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string; uri?: string };
};

type PlacesResponse = {
  rating?: number;
  userRatingCount?: number;
  reviews?: PlacesReview[];
};

const API_BASE = process.env.GOOGLE_PLACES_API_URL ?? "https://places.googleapis.com";

// Only link to Google's own profile pages for reviewers.
function safeGoogleUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.endsWith("google.com") ? value : undefined;
  } catch {
    return undefined;
  }
}

// Reads your reviews from the Google Places API (up to 5, picked by Google).
// Returns null if it isn't set up or fails, so the site falls back to the simple rating bar.
// This is the one function to replace when switching to the Business Profile API.
export async function getGoogleReviews(): Promise<GoogleReviewData | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey || !placeId) return null;

  try {
    const response = await fetch(
      `${API_BASE}/v1/places/${encodeURIComponent(placeId)}?languageCode=en`,
      {
        headers: {
          "X-Goog-Api-Key": apiKey,
          "X-Goog-FieldMask": "rating,userRatingCount,reviews",
        },
        // Refresh once a day.
        next: { revalidate: 86400 },
      }
    );

    if (!response.ok) {
      console.error("Google Places API error:", response.status);
      return null;
    }

    const data = (await response.json()) as PlacesResponse;

    if (typeof data.rating !== "number" || typeof data.userRatingCount !== "number") {
      return null;
    }

    const reviews: Review[] = (data.reviews ?? []).flatMap((review, index) => {
      const publishedAt = review.publishTime ? new Date(review.publishTime) : null;
      const text = review.originalText?.text ?? review.text?.text ?? "";

      if (!publishedAt || Number.isNaN(publishedAt.getTime()) || typeof review.rating !== "number") {
        return [];
      }

      return [
        {
          id: review.name ?? `review-${index}`,
          author: review.authorAttribution?.displayName ?? "Google user",
          authorUrl: safeGoogleUrl(review.authorAttribution?.uri),
          rating: review.rating,
          text,
          publishedAt,
          relativeTime: review.relativePublishTimeDescription,
        },
      ];
    });

    return { rating: data.rating, reviewCount: data.userRatingCount, reviews };
  } catch (error) {
    console.error("Failed to load Google reviews:", error);
    return null;
  }
}
