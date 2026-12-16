import { FiPackage, FiShoppingBag, FiTruck } from "react-icons/fi";
import { FEATURE_STEPS } from "@/constants/homeContent";

const STEP_ICONS = {
    bag: FiShoppingBag,
    package: FiPackage,
    truck: FiTruck,
};

export const FeaturesSection = () => {
    return (
        <section className="max-w-7xl mx-auto px-4 py-16">
            <div className="text-center mb-14">
                <h2 className="text-3xl font-bold text-foreground mb-3">
                    How Shopping With Us Works
                </h2>
                <p className="text-muted-foreground">
                    Simple, transparent steps from discovery to delivery
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {FEATURE_STEPS.map((step) => {
                    const Icon = STEP_ICONS[step.iconKey];
                    return (
                        <div key={step.id} className="flex flex-col items-center text-center p-6">
                            <div
                                className={`mb-6 flex size-20 items-center justify-center rounded-full ${step.badgeClass}`}
                            >
                                <Icon aria-hidden="true" className="size-8 text-first" />
                            </div>
                            <h3 className="text-xl font-semibold text-foreground mb-2">
                                {step.title}
                            </h3>
                            <p className="text-muted-foreground">{step.description}</p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
};
