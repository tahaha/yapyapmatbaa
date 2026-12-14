import { Star, User } from 'lucide-react';
import { useReviews } from '../hooks/useReviews.js';
import { resolveImageSrc } from './ProductImage.jsx';

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label={`5 üzerinden ${rating} yıldız`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={16}
          className={i < rating ? 'fill-ink text-ink' : 'text-rule-soft'}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
  const reviews = useReviews();

  if (reviews.length === 0) return null;

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="text-3xl text-balance font-black tracking-[-0.03em] text-ink sm:text-5xl">
            Müşterilerimiz ne diyor?
          </h2>
          <p className="mt-4 text-ink-muted">
            Baskı kalitemiz ve hizmetimiz hakkında gerçek geri bildirimler.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col rounded-[18px] border border-rule-soft bg-card p-6 sm:p-7"
            >
              <p className="flex-1 text-sm leading-7 text-pretty text-ink">{review.text}</p>

              <div className="mt-6 flex items-center gap-3 border-t border-rule-soft pt-5">
                {review.avatar ? (
                  <img
                    src={resolveImageSrc(review.avatar)}
                    alt={review.name}
                    className="h-11 w-11 rounded-full object-cover"
                    loading="lazy"
                  />
                ) : (
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-ink text-paper" aria-hidden="true">
                    <User size={20} />
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate font-extrabold text-ink">{review.name}</p>
                  {review.company && (
                    <p className="mt-0.5 truncate text-xs text-ink-muted">{review.company}</p>
                  )}
                </div>
                <div className="ml-auto shrink-0">
                  <StarRating rating={review.rating} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
