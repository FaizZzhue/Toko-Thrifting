import { useEffect, useState } from "react";
import { INITIAL_TESTIMONIALS } from "@/constants/testimonials";
import { ReviewGridSection } from "@/components/review/ReviewGridSection";
import { ReviewFormSection } from "@/components/review/ReviewFormSection";
import { usePageMeta } from "@/hooks/usePageMeta";

const REVIEWS_STORAGE_KEY = "thrift-heaven-reviews-v1";

function loadReviews() {
    try {
        const raw = window.localStorage.getItem(REVIEWS_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : null;
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_TESTIMONIALS;
    } catch {
        return INITIAL_TESTIMONIALS;
    }
}

export const Review = () => {
    const [reviews, setReviews] = useState(loadReviews);

    usePageMeta({
        title: "Customer Reviews",
        description: "Read verified customer feedback and share your Thrift Heaven shopping experience.",
    });

    useEffect(() => {
        try {
            window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(reviews));
        } catch {
            // Ignore storage quota errors in restricted browsing modes
        }
    }, [reviews]);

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
