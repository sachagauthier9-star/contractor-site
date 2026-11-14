export type Review = {
  id: string;
  author: string;
  authorUrl?: string;
  rating: number;
  text: string;
  publishedAt: Date;
  relativeTime?: string;
};

export type ReviewRules = {
  minRating: number;
  maxAgeMonths?: number;
  limit: number;
};

// Which reviews show on the home page: 5 stars only, no older than 4 months,
// newest first, at most 3. Change the numbers here to change the rules.
export const HOME_PAGE_RULES: ReviewRules = {
  minRating: 5,
  maxAgeMonths: 4,
  limit: 3,
};

export function filterReviews(
  reviews: Review[],
  rules: ReviewRules,
  now: Date = new Date()
): Review[] {
  let cutoff: Date | null = null;

  if (rules.maxAgeMonths !== undefined) {
    cutoff = new Date(now);
    cutoff.setMonth(cutoff.getMonth() - rules.maxAgeMonths);
  }

  return reviews
    .filter((review) => review.text.trim().length > 0)
    .filter((review) => review.rating >= rules.minRating)
    .filter((review) => !cutoff || review.publishedAt >= cutoff)
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
    .slice(0, rules.limit);
}
