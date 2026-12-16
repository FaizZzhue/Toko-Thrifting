import { useState } from "react";
import { INITIAL_TESTIMONIALS } from "@/constants/testimonials";
import { ReviewGridSection } from "@/components/review/ReviewGridSection";
import { ReviewFormSection } from "@/components/review/ReviewFormSection";

export const Review = () => {
    const [reviews, setReviews] = useState(INITIAL_TESTIMONIALS);

    const handleAddReview = (newReview) => {
        setReviews((prev) => [newReview, ...prev]);
    };

    return (
        <main className="min-h-screen overflow-x-hidden pt-20">
            <ReviewGridSection reviews={reviews} />
            <ReviewFormSection onAddReview={handleAddReview} />
        </main>
    );
};
