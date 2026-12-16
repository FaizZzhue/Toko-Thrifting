import { ProductHeroSection } from "@/components/product/ProductHeroSection";
import { ProductCatalogSection } from "@/components/product/ProductCatalogSection";

export const Product = () => {
    return (
        <main className="min-h-screen overflow-x-hidden">
            <ProductHeroSection />
            <ProductCatalogSection />
        </main>
    );
};
