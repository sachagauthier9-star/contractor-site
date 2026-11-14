// Shown only when live reviews can't be loaded (for example before the Google API key is set up).
// Update these two numbers when your Google Business Profile rating or review count changes.
const FALLBACK_RATING = 5;
const FALLBACK_REVIEW_COUNT = 2;

const PROFILE_URL = "https://www.google.com/maps?cid=14739740214808236765";

export function Star({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg className={`${className} fill-[#fbbc04]`} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 17.27 18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
    </svg>
  );
}

export default function GoogleRating({
  rating = FALLBACK_RATING,
  reviewCount = FALLBACK_REVIEW_COUNT,
}: {
  rating?: number;
  reviewCount?: number;
}) {
  const RATING = rating.toFixed(1);
  const REVIEW_COUNT = reviewCount;

  return (
    <section className="bg-white border-y border-slate-200 py-8 px-6">
      <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8 text-center sm:text-left">
        <div className="flex items-center gap-3">
          <svg className="w-9 h-9" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.1A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.43.34-2.1V7.07H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.93l3.66-2.83z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.07l3.66 2.83C6.71 7.31 9.14 5.38 12 5.38z"
            />
          </svg>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-extrabold text-slate-900">{RATING}</span>
              <div className="flex" role="img" aria-label={`${RATING} out of 5 stars`}>
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} />
                ))}
              </div>
            </div>
            <p className="text-sm text-slate-600">
              Based on {REVIEW_COUNT} Google reviews
            </p>
          </div>
        </div>

        <a
          href={PROFILE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#15933a] hover:bg-[#1fd655] text-slate-950 font-bold px-6 py-3 rounded-lg transition shadow-md"
        >
          Read Our Google Reviews
        </a>
      </div>
    </section>
  );
}
