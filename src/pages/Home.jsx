import { HeroSection } from "@/components/home/HeroSection";
import { ProductLogo } from "@/components/home/ProductLogo";
import { PurposeSection } from "@/components/home/PurposeSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { TopProductsSection } from "@/components/home/TopProductsSection";
import { TestimonialSection } from "@/components/home/TestimonialSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";

export const Home = () => {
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
