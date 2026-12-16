import { FaBoxOpen, FaRecycle, FaShoppingCart, FaTshirt, FaUser } from "react-icons/fa";
import { LuNotebookPen } from "react-icons/lu";
import { STORE_STATS } from "@/constants/aboutContent";

const STAT_ICONS = {
    shirt: FaTshirt,
    box: FaBoxOpen,
    user: FaUser,
    review: LuNotebookPen,
    recycle: FaRecycle,
    cart: FaShoppingCart,
};

export const StorySection = () => {
    return (
        <section className="bg-muted/50 py-20 px-4 sm:px-6 md:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-14">
                    <h2 className="text-3xl font-bold text-foreground">
                        Store <span className="text-link">Overview</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {STORE_STATS.map((stat) => {
                        const Icon = STAT_ICONS[stat.iconKey];
                        return (
                            <div
                                key={stat.id}
                                className="flex flex-col items-center justify-center gap-3 rounded-xl border border-warm-border bg-warm-surface p-8 text-center transition-colors hover:border-link"
                            >
                                <Icon aria-hidden="true" className="text-4xl text-first" />
                                <p className="text-3xl font-bold text-link tabular-nums">
                                    {stat.value}
                                </p>
                                <p className="text-base font-medium text-muted-foreground">
                                    {stat.title}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};
