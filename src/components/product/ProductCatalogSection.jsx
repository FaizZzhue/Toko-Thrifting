import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { FiCheck, FiSearch, FiShoppingBag, FiStar, FiX } from "react-icons/fi";
import { PRODUCT_CATEGORIES, PRODUCTS, SORT_OPTIONS, formatRupiah } from "@/constants/products";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

function sortProducts(list, sortBy) {
    const copy = [...list];
    if (sortBy === "price-asc") return copy.sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return copy.sort((a, b) => b.price - a.price);
    if (sortBy === "rating-desc") return copy.sort((a, b) => b.rating - a.rating);
    return copy.sort((a, b) => Number(b.featured) - Number(a.featured));
}

function CatalogCard({ product, inBag, onAdd, onOpenBag }) {
    return (
        <article className="flex flex-col rounded-xl border border-border bg-card overflow-hidden transition-colors hover:border-link">
            <Link
                to={`/product/${product.id}`}
                className="flex h-56 items-center justify-center bg-warm-surface/50 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
            >
                <img
                    src={product.img}
                    alt={product.alt}
                    width={224}
                    height={224}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                />
            </Link>
            <div className="flex flex-1 flex-col justify-between p-5 space-y-3">
                <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                        <span className="font-medium text-first">{product.category}</span>
                        <span className="rounded-full bg-warm-surface px-2.5 py-0.5 text-warm-heading border border-warm-border">
                            {product.condition}
                        </span>
                    </div>
                    <Link to={`/product/${product.id}`} className="mt-2 block hover:text-link transition-colors">
                        <h3 className="text-lg font-semibold text-card-foreground">{product.title}</h3>
                    </Link>
                    <p className="text-sm text-muted-foreground">
                        {product.material} · Size {product.size}
                    </p>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-3">
                    <span className="text-base font-bold text-first tabular-nums">
                        {formatRupiah(product.price)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-sm tabular-nums text-muted-foreground">
                        <FiStar aria-hidden="true" className="text-link fill-link" />
                        {product.rating.toFixed(1)}
                    </span>
                </div>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => (inBag ? onOpenBag() : onAdd(product))}
                        className="click-button flex-1 gap-1.5 px-4 py-2 text-xs"
                    >
                        {inBag ? <FiCheck aria-hidden="true" /> : <FiShoppingBag aria-hidden="true" />}
                        <span>{inBag ? "In Bag" : "Add to Bag"}</span>
                    </button>
                    <Link
                        to={`/product/${product.id}`}
                        className="inline-flex items-center justify-center rounded-full border border-border px-4 py-2 text-xs font-medium text-foreground transition-colors hover:border-link hover:text-link"
                    >
                        Details
                    </Link>
                </div>
            </div>
        </article>
    );
}

function CatalogFilterBar({
    searchQuery,
    onSearchChange,
    activeCategory,
    onCategoryChange,
    sortBy,
    onSortChange,
}) {
    return (
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
                {PRODUCT_CATEGORIES.map((category) => (
                    <button
                        key={category}
                        type="button"
                        onClick={() => onCategoryChange(category)}
                        aria-pressed={activeCategory === category}
                        className={cn(
                            "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link",
                            activeCategory === category
                                ? "border-first bg-first text-white"
                                : "border-border bg-background text-foreground hover:border-link hover:text-link"
                        )}
                    >
                        {category}
                    </button>
                ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative w-full sm:w-64">
                    <label htmlFor="catalog-search" className="sr-only">
                        Filter products by keyword
                    </label>
                    <FiSearch aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                        id="catalog-search"
                        type="text"
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                        placeholder="Search item or material..."
                        className="w-full rounded-full border border-border bg-background py-2 pl-10 pr-9 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => onSearchChange("")}
                            aria-label="Clear filter"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        >
                            <FiX aria-hidden="true" />
                        </button>
                    )}
                </div>

                <label htmlFor="catalog-sort" className="sr-only">
                    Sort products
                </label>
                <select
                    id="catalog-sort"
                    value={sortBy}
                    onChange={(e) => onSortChange(e.target.value)}
                    className="rounded-full border border-border bg-background px-4 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                >
                    {SORT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}

export const ProductCatalogSection = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [activeCategory, setActiveCategory] = useState("All");
    const [sortBy, setSortBy] = useState("featured");
    const { addItem, hasItem, openCart } = useCart();
    const searchQuery = searchParams.get("q") ?? "";

    const handleSearchChange = (value) => {
        setSearchParams(value ? { q: value } : {}, { replace: true });
    };

    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filteredProducts = sortProducts(
        PRODUCTS.filter((product) => {
            const matchesCategory = activeCategory === "All" || product.category === activeCategory;
            const matchesQuery =
                !normalizedQuery ||
                product.title.toLowerCase().includes(normalizedQuery) ||
                product.color.toLowerCase().includes(normalizedQuery) ||
                product.material.toLowerCase().includes(normalizedQuery) ||
                product.category.toLowerCase().includes(normalizedQuery);
            return matchesCategory && matchesQuery;
        }),
        sortBy
    );

    return (
        <section id="product-catalog" className="py-16 px-4">
            <div className="container mx-auto">
                <div className="mb-8">
                    <h2 className="text-3xl font-bold text-foreground">Featured Products</h2>
                    <p className="text-muted-foreground">
                        Showing <span className="tabular-nums font-medium text-foreground">{filteredProducts.length}</span>{" "}
                        of <span className="tabular-nums">{PRODUCTS.length}</span> curated items
                    </p>
                </div>

                <CatalogFilterBar
                    searchQuery={searchQuery}
                    onSearchChange={handleSearchChange}
                    activeCategory={activeCategory}
                    onCategoryChange={setActiveCategory}
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                />

                {filteredProducts.length === 0 ? (
                    <div className="rounded-xl border border-border bg-muted/40 py-14 text-center space-y-3">
                        <p className="text-lg font-medium text-foreground">No matching thrift pieces found.</p>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveCategory("All");
                                setSortBy("featured");
                                handleSearchChange("");
                            }}
                            className="click-button text-sm"
                        >
                            Reset Filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map((product) => (
                            <CatalogCard
                                key={product.id}
                                product={product}
                                inBag={hasItem(product.id)}
                                onAdd={addItem}
                                onOpenBag={openCart}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};
