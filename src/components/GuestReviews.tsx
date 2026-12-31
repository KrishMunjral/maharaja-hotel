import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Trash2 } from 'lucide-react';
import { sanitizeField } from '../lib/inquiryService';

interface GuestReview {
  id: string;
  name: string;
  rating: number;
  visitType: 'Hotel Stay' | 'Restaurant' | 'Madira Bar';
  comment: string;
  createdAt: string;
}

const STORAGE_KEY = 'maharaja_guest_reviews_v1';

function loadReviews(): GuestReview[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveReviews(list: GuestReview[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch {
    // ignore private browsing quota errors
  }
}

export function GuestReviews() {
  const [reviews, setReviews] = useState<GuestReview[]>([]);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [visitType, setVisitType] = useState<GuestReview['visitType']>('Hotel Stay');
  const [comment, setComment] = useState('');
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState('');
  const [error, setError] = useState('');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    setReviews(loadReviews());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSavedMsg('');

    if (website.trim().length > 0) return;

    const cleanName = sanitizeField(name, 60);
    const cleanComment = sanitizeField(comment, 500);

    if (cleanName.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (cleanComment.length < 10) {
      setError('Please write a short review (at least 10 characters).');
      return;
    }
    if (!consent) {
      setError('Please confirm consent under our Privacy & Security policy.');
      return;
    }

    const entry: GuestReview = {
      id: `rev-${Date.now()}`,
      name: cleanName,
      rating: Math.min(5, Math.max(1, rating)),
      visitType,
      comment: cleanComment,
      createdAt: new Date().toLocaleDateString('en-IN', { dateStyle: 'medium' }),
    };

    const next = [entry, ...reviews].slice(0, 20);
    setReviews(next);
    saveReviews(next);
    setName('');
    setRating(5);
    setComment('');
    setConsent(false);
    setSavedMsg('Thank you! Your review has been added below.');
  };

  const removeReview = (id: string) => {
    const next = reviews.filter((r) => r.id !== id);
    setReviews(next);
    saveReviews(next);
  };

  return (
    <div className="mt-14 grid grid-cols-1 gap-8 border-t border-stone-border pt-14 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="eyebrow">Share Your Experience</p>
        <h3 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.3rem)] leading-tight text-espresso">
          Write a Guest Review
        </h3>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 space-y-4 rounded-2xl border border-stone-border bg-paper p-6"
        >
          <div className="hidden" aria-hidden="true">
            <label htmlFor="rev-website">Leave empty</label>
            <input
              id="rev-website"
              type="text"
              tabIndex={-1}
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
            />
          </div>

          <div>
            <label htmlFor="rev-name" className="mb-1.5 block text-[12px] font-medium text-espresso">
              Your name *
            </label>
            <input
              id="rev-name"
              type="text"
              maxLength={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
              className="field-input"
              required
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="mb-1.5 block text-[12px] font-medium text-espresso">Rating *</span>
              <div className="flex min-h-[44px] items-center gap-1 rounded-xl border border-stone-border bg-ivory/60 px-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    aria-label={`Rate ${star} out of 5 stars`}
                    aria-pressed={rating >= star}
                    className="p-1 text-brass transition-transform hover:scale-110"
                  >
                    <Star
                      className={`h-5 w-5 ${star <= rating ? 'fill-current' : 'text-stone-muted'}`}
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label
                htmlFor="rev-visit"
                className="mb-1.5 block text-[12px] font-medium text-espresso"
              >
                Visit type
              </label>
              <select
                id="rev-visit"
                value={visitType}
                onChange={(e) => setVisitType(e.target.value as GuestReview['visitType'])}
                className="field-input"
              >
                <option value="Hotel Stay">Hotel Stay</option>
                <option value="Restaurant">Restaurant</option>
                <option value="Madira Bar">Madira Bar</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="rev-comment"
              className="mb-1.5 block text-[12px] font-medium text-espresso"
            >
              Your review *
            </label>
            <textarea
              id="rev-comment"
              rows={3}
              maxLength={500}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share what you liked about your stay or visit..."
              className="field-input min-h-[96px] resize-y py-2.5"
              required
            />
          </div>

          <label className="flex cursor-pointer items-start gap-2.5 text-[12px] leading-relaxed text-umber">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#6D1D2C]"
            />
            <span>
              I agree to the{' '}
              <Link to="/privacy" className="font-medium text-burgundy underline underline-offset-2">
                Privacy &amp; Security Policy
              </Link>{' '}
              and confirm this review reflects my genuine visit.
            </span>
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-xl border border-burgundy/30 bg-burgundy/5 px-3.5 py-2 text-[12px] font-medium text-burgundy"
            >
              {error}
            </p>
          )}
          {savedMsg && (
            <p
              role="status"
              className="rounded-xl border border-brass/50 bg-brass/10 px-3.5 py-2 text-[12px] font-medium text-espresso"
            >
              {savedMsg}
            </p>
          )}

          <button type="submit" className="btn-primary w-full">
            Post Review
          </button>
          <p className="text-[11px] leading-relaxed text-umber">
            Reviews submitted here are saved in your browser on this device. No fake or pre-written
            reviews are displayed.
          </p>
        </form>
      </div>

      <div className="lg:col-span-7">
        <p className="eyebrow">Guest Feedback</p>
        <h3 className="mt-2 font-serif text-[clamp(1.75rem,3vw,2.3rem)] leading-tight text-espresso">
          Submitted Reviews {reviews.length > 0 ? `(${reviews.length})` : ''}
        </h3>

        {reviews.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-stone-muted bg-paper/70 p-8 text-center">
            <p className="font-serif text-xl text-espresso">Be the first to leave a review here</p>
            <p className="mt-2 text-[14px] text-umber">
              Share feedback from your stay or dining visit using the form, or browse verified guest
              reviews on our Google Maps listing above.
            </p>
          </div>
        ) : (
          <ul className="mt-6 space-y-4">
            {reviews.map((rev) => (
              <li
                key={rev.id}
                className="rounded-2xl border border-stone-border bg-paper p-5 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-espresso">{rev.name}</p>
                    <p className="text-[12px] text-umber">
                      {rev.visitType} · {rev.createdAt}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="inline-flex items-center gap-0.5 text-brass"
                      aria-label={`${rev.rating} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`h-3.5 w-3.5 ${
                            s <= rev.rating ? 'fill-current' : 'text-stone-muted'
                          }`}
                        />
                      ))}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeReview(rev.id)}
                      aria-label={`Delete review by ${rev.name}`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-umber transition-colors hover:bg-alabaster hover:text-burgundy"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-[14px] leading-relaxed text-espresso/90">{rev.comment}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
