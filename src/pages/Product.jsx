import { ProductHeroSection } from "@/components/product/ProductHeroSection";
import { ProductCatalogSection } from "@/components/product/ProductCatalogSection";
import { usePageMeta } from "@/hooks/usePageMeta";

export const Product = () => {
    usePageMeta({
        title: "Vintage Catalog",
        description:
            "Browse 1-of-1 vintage clothing, denim, outerwear, shoes, and accessories with transparent sizing and condition grading.",
    });

    return (
        <main className="min-h-screen overflow-x-hidden">
            <ProductHeroSection />
            <ProductCatalogSection />
        </main>
    );
};
