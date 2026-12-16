import { VISION_CARDS } from "@/constants/aboutContent";

export const VisionSection = () => {
    return (
        <section className="w-full py-20 px-4 sm:px-6 md:px-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                <div>
                    <h2 className="text-3xl font-bold text-foreground mb-4">
                        Your Style. Delivered.
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        Discover clothing that suits your personality. We provide curated styles
                        that match your needs and help you look great every day—effortlessly.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {VISION_CARDS.map((card) => (
                        <article
                            key={card.id}
                            className={`rounded-lg border border-warm-border bg-warm-surface p-6 transition-colors hover:border-link ${
                                card.fullWidth ? "sm:col-span-2" : ""
                            }`}
                        >
                            <h3 className="mb-2 border-b border-warm-border pb-2 text-lg font-semibold text-warm-heading">
                                {card.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-muted-foreground">
                                {card.description}
                            </p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};
