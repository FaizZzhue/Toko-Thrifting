import { FiStar } from "react-icons/fi";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

function StarRatingDisplay({ rating }) {
    return (
        <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
            {[1, 2, 3, 4, 5].map((star) => (
                <FiStar
                    key={star}
                    aria-hidden="true"
                    className={star <= rating ? "size-4 text-link fill-link" : "size-4 text-border"}
                />
            ))}
        </div>
    );
}

export const ReviewGridSection = ({ reviews }) => {
    const averageRating =
        reviews.length > 0
            ? (reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length).toFixed(1)
            : "0.0";

    return (
        <section className="py-16 px-4">
            <div className="container mx-auto">
                <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-border pb-6">
                    <div>
                        <h1 className="text-4xl font-bold text-foreground">
                            Customer <span className="text-first">Reviews</span>
                        </h1>
                        <p className="mt-2 text-muted-foreground">
                            Honest feedback from our Thrift Heaven community
                        </p>
                    </div>
                    <div className="flex items-center gap-3 rounded-lg border border-warm-border bg-warm-surface px-5 py-3">
                        <span className="text-3xl font-bold text-first tabular-nums">{averageRating}</span>
                        <div>
                            <StarRatingDisplay rating={Math.round(Number(averageRating))} />
                            <p className="text-xs text-muted-foreground tabular-nums mt-0.5">
                                Based on {reviews.length} reviews
                            </p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {reviews.map((review) => (
                        <article
                            key={review.id}
                            className="flex flex-col justify-between gap-4 rounded-xl border border-border bg-card p-6"
                        >
                            <div className="space-y-3">
                                <div className="flex items-center justify-between gap-2">
                                    <StarRatingDisplay rating={review.rating} />
                                    <span className="text-xs text-muted-foreground tabular-nums">
                                        {review.date}
                                    </span>
                                </div>
                                <p className="text-sm leading-relaxed text-muted-foreground">
                                    &ldquo;{review.text}&rdquo;
                                </p>
                            </div>
                            <div className="flex items-center gap-3 pt-2 border-t border-border">
                                <Avatar className="size-9">
                                    <AvatarFallback className="bg-first text-white text-xs font-semibold">
                                        {review.name.slice(0, 2).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                                <span className="font-semibold text-card-foreground">{review.name}</span>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};
