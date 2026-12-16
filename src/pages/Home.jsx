import { HeroSection } from "@/components/home/HeroSection";
import { ProductLogo } from "@/components/home/ProductLogo";
import { PurposeSection } from "@/components/home/PurposeSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { TopProductsSection } from "@/components/home/TopProductsSection";
import { TestimonialSection } from "@/components/home/TestimonialSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { usePageMeta } from "@/hooks/usePageMeta";

export const Home = () => {
    usePageMeta({
        title: "Curated Vintage & Thrift Fashion",
        description:
            "Shop hand-picked 80s & 90s vintage tees, corduroy overshirts, selvedge denim, leather bombers, and curated streetwear at Thrift Heaven.",
    });

    return (
        <main className="min-h-screen overflow-x-hidden">
            <HeroSection />
            <ProductLogo />
            <PurposeSection />
            <FeaturesSection />
            <TopProductsSection />
            <TestimonialSection />
            <NewsletterSection />
        </main>
    );
};
