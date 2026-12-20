'use client';

import React, { useState } from 'react';
import { MessageSquarePlus, ShieldCheck, Star } from 'lucide-react';

interface VerifiedReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export function ReviewsSection() {
  const [reviews, setReviews] = useState<VerifiedReview[]>([]);
  const [author, setAuthor] = useState('');
  const [city, setCity] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submittedNote, setSubmittedNote] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !comment.trim()) return;

    const entry: VerifiedReview = {
      id: `rev-${Date.now()}`,
      author: author.trim(),
      city: city.trim() || 'India',
      rating,
      comment: comment.trim(),
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setReviews((prev) => [entry, ...prev]);
    setAuthor('');
    setCity('');
    setRating(5);
    setComment('');
    setSubmittedNote(true);
    setTimeout(() => setSubmittedNote(false), 3000);
  };

  return (
    <section className="border-t border-zinc-200 bg-zinc-50 py-20 text-zinc-900 sm:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-bold tracking-wider text-emerald-700 uppercase">
              <ShieldCheck className="h-3.5 w-3.5" />
              Genuine Reviews Only
            </span>
            <h2 className="mt-3 font-serif text-3xl font-bold text-zinc-900">
              Customer Reviews
            </h2>
            <p className="mt-1 text-sm text-zinc-600">
              We do not display fabricated testimonials. Only genuine customer submissions appear
              here.
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Verified Review Feed */}
          <div className="lg:col-span-7">
            {reviews.length === 0 ? (
              <div className="flex h-full min-h-[240px] flex-col items-center justify-center rounded-3xl border border-dashed border-zinc-300 bg-white p-8 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-500">
                  <Star className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-zinc-900">
                  No verified reviews yet
                </h3>
                <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-zinc-500">
                  Be the first customer to share your genuine experience with Colgate Power Dant
                  Raksh, or connect this component to your verified order-review backend.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-bold text-zinc-900">{rev.author}</p>
                        <p className="text-xs text-zinc-500">
                          {rev.city} • {rev.createdAt}
                        </p>
                      </div>
                      <div className="flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-700">{rev.comment}</p>
                  </article>
                ))}
              </div>
            )}
          </div>

          {/* Submit a Genuine Review */}
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-2xs lg:col-span-5"
          >
            <div className="flex items-center gap-2">
              <MessageSquarePlus className="h-5 w-5 text-[#E11D2E]" />
              <h3 className="text-base font-bold text-zinc-900">Share Your Experience</h3>
            </div>

            <div className="mt-4 space-y-4">
              <div>
                <label className="text-xs font-semibold text-zinc-700">Your Name *</label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g. Rajesh Verma"
                  className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E11D2E]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Pune"
                  className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E11D2E]"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700">Rating</label>
                <div className="mt-1 flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className={`rounded-lg p-1.5 transition ${
                        star <= rating ? 'text-amber-500' : 'text-zinc-300'
                      }`}
                    >
                      <Star className="h-5 w-5 fill-current" />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-700">Your Review *</label>
                <textarea
                  required
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Share honest feedback about taste, freshness, or packaging..."
                  className="mt-1 w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#E11D2E]"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-[#E11D2E] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#c81625]"
              >
                Submit Review
              </button>

              {submittedNote && (
                <p className="text-center text-xs font-medium text-emerald-700">
                  Thank you! Your review has been added to the session list.
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
