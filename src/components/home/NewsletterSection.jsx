import { useState } from "react";
import { FiArrowRight } from "react-icons/fi";

export const NewsletterSection = () => {
    const [email, setEmail] = useState("");
    const [status, setStatus] = useState({ type: "idle", message: "" });

    const handleSubscribe = (event) => {
        event.preventDefault();
        const trimmed = email.trim();
        if (!trimmed || !trimmed.includes("@")) {
            setStatus({ type: "error", message: "Please enter a valid email address." });
            return;
        }
        // TODO(BE): Submit subscription to POST /api/newsletter; see docs/API-CONTRACT.md
        setStatus({ type: "success", message: "Subscribed! You will hear about our next drop." });
        setEmail("");
    };

    return (
        <section id="newsletter" className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="relative overflow-hidden rounded-2xl bg-link px-6 py-14 md:px-16">
                <div
                    aria-hidden="true"
                    className="clip-path-slant absolute top-0 right-0 hidden h-full w-1/2 bg-first md:block"
                />
                <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="max-w-lg text-center lg:text-left text-white">
                        <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                            Get Notified About New Drops
                        </h2>
                        <p className="text-sm sm:text-base text-white/90">
                            Fresh curated streetwear and vintage pieces delivered to your inbox first.
                        </p>
                    </div>

                    <form onSubmit={handleSubscribe} noValidate className="w-full max-w-md">
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-0">
                            <label htmlFor="newsletter-email" className="sr-only">
                                Email address
                            </label>
                            <input
                                id="newsletter-email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Your email address"
                                className="w-full rounded-xl sm:rounded-l-xl sm:rounded-r-none bg-background px-4 py-3.5 text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                            />
                            <button
                                type="submit"
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl sm:rounded-l-none sm:rounded-r-xl bg-vintage px-6 py-3.5 font-medium text-first transition-colors hover:bg-vintage/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                <span>Subscribe</span>
                                <FiArrowRight aria-hidden="true" className="size-4" />
                            </button>
                        </div>
                        {status.message && (
                            <p
                                role="status"
                                className="mt-2 text-sm text-white font-medium"
                            >
                                {status.message}
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};
