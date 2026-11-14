import GoogleRating, { Star } from "./GoogleRating";
import { getGoogleReviews } from "../lib/googleReviews";
import { HOME_PAGE_RULES, filterReviews } from "../lib/reviews";

const dateFormat = new Intl.DateTimeFormat("en-CA", { year: "numeric", month: "long" });

// Rating bar plus the reviews that pass the home page rules. If live reviews aren't
// available, only the simple rating bar is shown.
export default async function GoogleReviews() {
  const data = await getGoogleReviews();

  if (!data) {
    return <GoogleRating />;
  }

  const reviews = filterReviews(data.reviews, HOME_PAGE_RULES);

  return (
    <>
      <GoogleRating rating={data.rating} reviewCount={data.reviewCount} />

      {reviews.length > 0 && (
        <section className="bg-slate-50 py-14 px-6">
          <div className="max-w-6xl mx-auto space-y-8">
            <h2 className="text-3xl font-bold text-slate-900 text-center">
              What Our Customers Say
            </h2>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {reviews.map((review) => (
                <figure
                  key={review.id}
                  className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col gap-4"
                >
                  <div className="flex" role="img" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, index) => (
                      <Star key={index} className="w-5 h-5" />
                    ))}
                  </div>

                  <blockquote className="text-slate-700 leading-relaxed grow">
                    {review.text}
                  </blockquote>

                  <figcaption className="text-sm text-slate-500">
                    <span className="font-semibold text-slate-900">
                      {review.authorUrl ? (
                        <a
                          href={review.authorUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#15933a] transition"
                        >
                          {review.author}
                        </a>
                      ) : (
                        review.author
                      )}
                    </span>
                    <span className="block">
                      {dateFormat.format(review.publishedAt)} · Posted on Google
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
