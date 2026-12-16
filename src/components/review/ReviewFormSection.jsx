import { useState } from "react";

export const ReviewFormSection = ({ onAddReview }) => {
    const [name, setName] = useState("");
    const [rating, setRating] = useState(5);
    const [text, setText] = useState("");
    const [feedback, setFeedback] = useState({ type: "idle", message: "" });

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!name.trim() || !text.trim()) {
            setFeedback({ type: "error", message: "Please fill in your name and review." });
            return;
        }
        // TODO(BE): Persist new review via POST /api/reviews; see docs/API-CONTRACT.md
        onAddReview({
            id: Date.now(),
            name: name.trim(),
            rating: Number(rating),
            date: new Date().toISOString().slice(0, 10),
            text: text.trim(),
        });
        setName("");
        setRating(5);
        setText("");
        setFeedback({ type: "success", message: "Thank you! Your review has been added." });
    };

    return (
        <section className="bg-muted/50 py-16 px-4">
            <div className="container max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold text-foreground mb-2">Leave a Review</h2>
                <p className="text-sm text-muted-foreground mb-6">
                    Share your experience with Thrift Heaven.
                </p>

                <form onSubmit={handleSubmit} noValidate className="space-y-4 rounded-xl border border-border bg-card p-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="review-name" className="block text-sm font-medium text-foreground mb-1">
                                Your Name
                            </label>
                            <input
                                id="review-name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="e.g. Nadia"
                                className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                            />
                        </div>
                        <div>
                            <label htmlFor="review-rating" className="block text-sm font-medium text-foreground mb-1">
                                Rating
                            </label>
                            <select
                                id="review-rating"
                                value={rating}
                                onChange={(e) => setRating(Number(e.target.value))}
                                className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                            >
                                {[5, 4, 3, 2, 1].map((value) => (
                                    <option key={value} value={value}>
                                        {value} Stars
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label htmlFor="review-text" className="block text-sm font-medium text-foreground mb-1">
                            Your Review
                        </label>
                        <textarea
                            id="review-text"
                            rows={4}
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            placeholder="Tell us about the item condition, fit, or service..."
                            className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                        />
                    </div>

                    {feedback.message && (
                        <p
                            role="status"
                            className={feedback.type === "error" ? "text-sm text-destructive" : "text-sm text-first font-medium"}
                        >
                            {feedback.message}
                        </p>
                    )}

                    <button type="submit" className="click-button text-sm">
                        Submit Review
                    </button>
                </form>
            </div>
        </section>
    );
};
