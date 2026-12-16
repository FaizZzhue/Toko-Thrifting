import { BRAND_LOGOS } from "@/constants/homeContent";

function LogoTrack({ duplicate = false }) {
    return BRAND_LOGOS.map((brand) => (
        <img
            key={duplicate ? `dup-${brand.name}` : brand.name}
            src={brand.src}
            alt={duplicate ? "" : `${brand.name} logo`}
            aria-hidden={duplicate || undefined}
            className="mx-12 h-8 w-36 shrink-0 object-contain grayscale opacity-70 transition-opacity duration-200 hover:grayscale-0 hover:opacity-100"
        />
    ));
}

export const ProductLogo = () => {
    return (
        <section
            id="brands"
            aria-label="Curated brands"
            className="container mx-auto flex flex-col sm:flex-row sm:items-center items-start gap-8 overflow-hidden px-4 py-16"
        >
            <div className="w-64 shrink-0 border-l-4 border-first bg-background px-5 py-2 text-left text-lg sm:text-base font-semibold text-muted-foreground">
                Curated brands <br /> we regularly carry
            </div>
            <div className="flex overflow-hidden w-full">
                <div className="flex animate-marquee whitespace-nowrap">
                    <LogoTrack />
                    <LogoTrack duplicate />
                </div>
            </div>
        </section>
    );
};
