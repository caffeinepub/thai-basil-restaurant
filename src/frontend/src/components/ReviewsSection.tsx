import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useReviews, useSubmitReview } from "@/hooks/useQueries";
import { Loader2, Star } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import type { Review } from "../backend.d";

// ─── Static testimonials ───────────────────────────────────────────────────

const STATIC_REVIEWS = [
  {
    name: "Priya S.",
    rating: 5,
    comment:
      "Hands down the best Mango Sticky Rice in Bangalore. The flavours transport you straight to Bangkok!",
    date: "February 2025",
  },
  {
    name: "Rahul M.",
    rating: 4,
    comment:
      "The Tom Yum Soup is absolutely authentic. Perfect for a cozy dinner with family. Will definitely come back!",
    date: "January 2025",
  },
  {
    name: "Ananya K.",
    rating: 5,
    comment:
      "Pad Thai here is unmatched. Cozy atmosphere, friendly staff, and incredibly authentic Thai food. My go-to restaurant!",
    date: "March 2025",
  },
];

function StarRating({
  value,
  onChange,
}: { value: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          onMouseEnter={() => setHovered(star)}
          onMouseLeave={() => setHovered(0)}
          onClick={() => onChange(star)}
          className={`text-2xl transition-colors ${
            star <= (hovered || value) ? "text-thai-gold" : "text-thai-gold/30"
          }`}
          aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

function ReviewCard({
  name,
  rating,
  comment,
  date,
}: { name: string; rating: number; comment: string; date: string }) {
  return (
    <div className="relative bg-thai-walnut rounded-xl p-6 border border-thai-gold/15 shadow-warm hover:shadow-gold transition-all duration-300 overflow-hidden flex flex-col">
      {/* Oversized decorative quote mark — editorial typographic signature */}
      <span
        className="absolute -top-2 -left-1 font-display font-bold text-thai-gold/10 select-none pointer-events-none leading-none"
        style={{ fontSize: "7rem", lineHeight: 1 }}
        aria-hidden="true"
      >
        "
      </span>

      {/* Stars */}
      <div className="flex gap-0.5 mb-4 relative z-10">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={14}
            className={
              star <= rating
                ? "fill-thai-gold text-thai-gold"
                : "fill-thai-gold/20 text-thai-gold/20"
            }
          />
        ))}
      </div>

      {/* Quote — the most important element; gets generous size */}
      <p className="text-thai-ivory/90 font-body text-[0.9rem] leading-[1.65] mb-5 flex-1 relative z-10">
        {comment}
      </p>

      {/* Reviewer footer */}
      <div className="flex items-center justify-between relative z-10 border-t border-thai-gold/15 pt-4">
        <div className="flex items-center gap-2.5">
          {/* Avatar: crimson disc with gold initial — clear, intentional */}
          <div className="w-9 h-9 rounded-full bg-thai-crimson flex items-center justify-center text-thai-ivory font-display font-bold text-sm flex-shrink-0 shadow-sm">
            {name[0]}
          </div>
          <span className="font-body font-semibold text-sm text-thai-ivory">
            {name}
          </span>
        </div>
        <span className="text-xs text-thai-ivory/45 font-body">{date}</span>
      </div>
    </div>
  );
}

function formatReviewDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
}

export function ReviewsSection() {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [reviewName, setReviewName] = useState("");
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const { data: backendReviews } = useReviews();
  const submitReview = useSubmitReview();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.1 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) {
      toast.error("Please fill in all fields.");
      return;
    }
    try {
      await submitReview.mutateAsync({
        name: reviewName.trim(),
        rating: BigInt(reviewRating),
        comment: reviewComment.trim(),
      });
      toast.success("Thank you for your review!");
      setReviewName("");
      setReviewRating(5);
      setReviewComment("");
    } catch {
      toast.error("Unable to submit review. Please try again.");
    }
  };

  const dynamicReviews: Array<{
    name: string;
    rating: number;
    comment: string;
    date: string;
  }> = (backendReviews ?? []).map((r: Review) => ({
    name: r.name,
    rating: Number(r.rating),
    comment: r.comment,
    date: formatReviewDate(r.date),
  }));

  const allReviews = [...STATIC_REVIEWS, ...dynamicReviews];

  return (
    <section
      id="reviews"
      ref={ref}
      data-ocid="reviews.section"
      className="section-cream py-20 lg:py-28"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-thai-crimson text-xs font-body font-semibold tracking-[0.25em] uppercase mb-3">
            Guest Voices
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-thai-charcoal mb-4">
            What Our Guests Say
          </h2>
          <div className="gold-divider max-w-xs mx-auto mb-6" />

          {/* Overall rating */}
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-thai-walnut rounded-xl px-6 py-4 text-thai-ivory">
            <div className="text-center">
              <div className="text-4xl font-display font-bold text-thai-gold leading-none">
                4.3
              </div>
              <div className="text-thai-ivory/60 font-body text-xs mt-0.5">
                out of 5
              </div>
            </div>
            <div className="hidden sm:block w-px h-10 bg-thai-gold/30" />
            <div>
              <div className="flex gap-0.5 mb-1">
                {[1, 2, 3, 4, 5].map((s) => (
                  <span
                    key={s}
                    className={
                      s <= 4
                        ? "text-thai-gold text-xl"
                        : "text-thai-gold/30 text-xl"
                    }
                  >
                    ★
                  </span>
                ))}
              </div>
              <p className="text-thai-ivory/70 font-body text-sm">
                1,700+ happy guests
              </p>
            </div>
          </div>
        </div>

        {/* Reviews grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {allReviews.map((review, i) => (
            <ReviewCard key={`${review.name}-${i}`} {...review} />
          ))}
        </div>

        {/* Submit review form */}
        <div className="max-w-xl mx-auto bg-thai-walnut rounded-xl p-8 border border-thai-gold/20 shadow-warm">
          <h3 className="font-display text-xl font-bold text-thai-ivory mb-2">
            Share Your Experience
          </h3>
          <p className="text-thai-ivory/60 font-body text-sm mb-6">
            Visited Thai Basil recently? We'd love to hear from you!
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label
                htmlFor="review-name"
                className="text-thai-ivory/80 font-body text-sm mb-1 block"
              >
                Your Name
              </Label>
              <Input
                id="review-name"
                data-ocid="reviews.name_input"
                value={reviewName}
                onChange={(e) => setReviewName(e.target.value)}
                placeholder="e.g. Priya S."
                className="bg-thai-walnut-mid border-thai-gold/30 text-thai-ivory placeholder:text-thai-ivory/30 focus:ring-thai-gold"
              />
            </div>

            <div>
              <Label className="text-thai-ivory/80 font-body text-sm mb-2 block">
                Rating
              </Label>
              <StarRating value={reviewRating} onChange={setReviewRating} />
            </div>

            <div>
              <Label
                htmlFor="review-comment"
                className="text-thai-ivory/80 font-body text-sm mb-1 block"
              >
                Your Review
              </Label>
              <Textarea
                id="review-comment"
                data-ocid="reviews.comment_textarea"
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Tell us about your experience..."
                rows={3}
                className="bg-thai-walnut-mid border-thai-gold/30 text-thai-ivory placeholder:text-thai-ivory/30 focus:ring-thai-gold resize-none"
              />
            </div>

            <Button
              type="submit"
              data-ocid="reviews.submit_button"
              disabled={submitReview.isPending}
              className="w-full bg-thai-crimson hover:bg-thai-crimson-light text-thai-ivory font-body font-semibold border border-thai-gold/30 transition-all duration-200"
            >
              {submitReview.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />{" "}
                  Submitting...
                </>
              ) : (
                "Submit Review"
              )}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
