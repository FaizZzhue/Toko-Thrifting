import { PURPOSE_ITEMS } from "@/constants/homeContent";

export const PurposeSection = () => {
    return (
        <section className="w-full bg-muted/60 py-16 px-4 sm:px-6 md:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-wide text-link mb-2">
                            Why Thrift Heaven
                        </p>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                            Quality pre-loved fashion built to last
                        </h2>
                    </div>

                    <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {PURPOSE_ITEMS.map((entry) => (
                            <div key={entry.id} className="flex items-start gap-4">
                                <span
                                    aria-hidden="true"
                                    className={`mt-1.5 size-4 shrink-0 rounded-full ${entry.accentClass}`}
                                />
                                <div>
                                    <h3 className="text-xl font-semibold text-foreground mb-2">
                                        {entry.title}
                                    </h3>
                                    <p className="text-muted-foreground">{entry.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};
