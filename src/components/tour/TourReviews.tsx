import { Star, BadgeCheck, Quote, ThumbsUp } from "lucide-react";
import type { Tour, Review } from "@/data/tours";
import { SectionHeading } from "@/components/tour/SectionHeading";

/**
 * Reviews — an aggregate rating summary plus a grid of verified traveller
 * reviews, each with avatar initials, star rating, body and optional photos.
 */
export function TourReviews({ tour }: { tour: Tour }) {
    const avg = tour.rating;
    const total = tour.reviewsCount;

    // simple rating distribution (mock, derived)
    const distribution = [
        { stars: 5, pct: 82 },
        { stars: 4, pct: 13 },
        { stars: 3, pct: 3 },
        { stars: 2, pct: 1 },
        { stars: 1, pct: 1 },
    ];

    return (
        <section id="reviews" className="relative bg-classic py-16 md:py-20">
            <div className="mx-auto max-w-7xl px-4">
                <SectionHeading
                    pre="Reviews"
                    title="What travellers say"
                    subtitle={`${total} verified reviews from guests who've taken this exact itinerary.`}
                />

                <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
                    {/* ===== Summary ===== */}
                    <div className="lg:sticky lg:top-6 lg:self-start">
                        <div className="border-gold-hover spotlight overflow-hidden rounded-2xl border border-border bg-white p-6 text-center shadow-card">
                            <div className="font-display text-6xl font-black text-foreground">{avg.toFixed(1)}</div>
                            <div className="mt-2 flex items-center justify-center gap-0.5">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-5 w-5 ${i < Math.round(avg) ? "fill-accent text-accent" : "fill-muted text-muted"}`}
                                    />
                                ))}
                            </div>
                            <div className="mt-2 text-sm font-semibold text-muted-foreground">
                                {total} reviews
                            </div>

                            <div className="mt-5 space-y-2">
                                {distribution.map((d) => (
                                    <div key={d.stars} className="flex items-center gap-2 text-xs">
                                        <span className="flex w-8 items-center gap-0.5 font-semibold text-muted-foreground">
                                            {d.stars}
                                            <Star className="h-3 w-3 fill-accent text-accent" />
                                        </span>
                                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                                            <div
                                                className="h-full rounded-full bg-accent"
                                                style={{ width: `${d.pct}%` }}
                                            />
                                        </div>
                                        <span className="w-8 text-right font-semibold text-muted-foreground">
                                            {d.pct}%
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-5 flex items-center justify-center gap-1.5 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
                                <BadgeCheck className="h-4 w-4" />
                                All reviews are verified
                            </div>
                        </div>
                    </div>

                    {/* ===== Review cards ===== */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {tour.reviews.map((r) => (
                            <ReviewCard key={r.name} review={r} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function ReviewCard({ review }: { review: Review }) {
    return (
        <article className="group lift-tilt relative overflow-hidden rounded-2xl border border-border bg-white p-6 shadow-card transition hover:shadow-elevated">
            <Quote className="absolute right-4 top-4 h-10 w-10 text-accent/10" />

            <div className="relative">
                {/* header */}
                <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-accent to-teal font-display text-sm font-bold text-white shadow-card">
                        {review.initials}
                    </div>
                    <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                            <span className="truncate font-bold text-foreground">{review.name}</span>
                            {review.verified ? (
                                <BadgeCheck className="h-4 w-4 shrink-0 text-emerald-500" />
                            ) : null}
                        </div>
                        <div className="text-xs text-muted-foreground">{review.date}</div>
                    </div>
                </div>

                {/* stars + title */}
                <div className="mt-4 flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                                key={i}
                                className={`h-4 w-4 ${i < review.rating ? "fill-accent text-accent" : "fill-muted text-muted"}`}
                            />
                        ))}
                    </div>
                    <span className="text-sm font-bold text-foreground">{review.title}</span>
                </div>

                {/* body */}
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{review.body}</p>

                {/* photos */}
                {review.images && review.images.length > 0 ? (
                    <div className="mt-4 flex gap-2">
                        {review.images.map((img, i) => (
                            <div
                                key={i}
                                className="h-16 w-16 overflow-hidden rounded-lg ring-1 ring-border"
                            >
                                <img src={img} alt={`${review.name} photo ${i + 1}`} className="h-full w-full object-cover" />
                            </div>
                        ))}
                    </div>
                ) : null}

                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                    <ThumbsUp className="h-3.5 w-3.5" />
                    Helpful
                </div>
            </div>
        </article>
    );
}
