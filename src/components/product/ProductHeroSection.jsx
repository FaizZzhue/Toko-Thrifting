export const ProductHeroSection = () => {
    return (
        <section
            id="product-hero"
            className="flex min-h-[55vh] flex-col items-center justify-center bg-warm-surface/60 px-4 pt-28 pb-14 text-center"
        >
            <div className="container max-w-3xl mx-auto space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground animate-fade-in">
                    Discover Your Style, <span className="text-first">Sustainably</span>
                </h1>
                <p className="text-lg text-muted-foreground">
                    Explore our curated collection of pre-loved streetwear and vintage pieces
                    that speak your vibe.
                </p>
                <div className="pt-2">
                    <a href="#product-catalog" className="click-button text-sm">
                        Browse Catalog
                    </a>
                </div>
            </div>
        </section>
    );
};
