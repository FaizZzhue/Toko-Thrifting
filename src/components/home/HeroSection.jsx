import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowRight, FiSearch, FiX } from "react-icons/fi";

export const HeroSection = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const navigate = useNavigate();

    const handleSearchSubmit = (event) => {
        event.preventDefault();
        const trimmed = searchQuery.trim();
        navigate(trimmed ? `/product?q=${encodeURIComponent(trimmed)}` : "/product");
    };

    return (
        <section
            id="hero"
            className="relative flex min-h-screen flex-col items-center justify-center bg-warm-surface/60 px-4 pt-20"
        >
            <div className="container max-w-4xl mx-auto text-center">
                <div className="space-y-5">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground opacity-0 animate-fade-in">
                        Curated Thrift <span className="text-first">Showcase</span>
                    </h1>

                    <Link
                        to="/product"
                        className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-lg font-medium text-first transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                    >
                        <span>Find your dream item</span>
                        <FiArrowRight aria-hidden="true" />
                    </Link>

                    <form
                        onSubmit={handleSearchSubmit}
                        className="flex flex-col sm:flex-row gap-3 pt-4 justify-center opacity-0 animate-fade-in-delay-2"
                    >
                        <div className="relative w-full sm:max-w-md">
                            <label htmlFor="hero-product-search" className="sr-only">
                                Search thrift products
                            </label>
                            <FiSearch
                                aria-hidden="true"
                                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                                size={18}
                            />
                            <input
                                id="hero-product-search"
                                type="text"
                                placeholder="Search jackets, shoes, caps..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full rounded-full border border-border bg-background py-2.5 pl-11 pr-10 text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                            />
                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery("")}
                                    aria-label="Clear search query"
                                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                                >
                                    <FiX aria-hidden="true" size={18} />
                                </button>
                            )}
                        </div>
                        <button type="submit" aria-label="Search products" className="click-button">
                            Search
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
};
