import { Link } from "react-router-dom";
import { FiStar } from "react-icons/fi";
import { PRODUCTS, formatRupiah } from "@/constants/products";

function FeaturedProductCard({ product }) {
    return (
        <Link
            to={`/product?q=${encodeURIComponent(product.title)}`}
            className="group flex w-full flex-col items-center rounded-xl border border-border bg-card p-4 transition-colors hover:border-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
        >
            <img
                src={product.img}
                alt={product.alt}
                width={192}
                height={192}
                loading="lazy"
                decoding="async"
                className="h-48 w-48 rounded-lg object-contain"
            />
            <div className="mt-4 w-full text-center space-y-1">
                <h3 className="font-semibold text-card-foreground group-hover:text-link transition-colors">
                    {product.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                    {product.color} · {product.size}
                </p>
                <p className="text-sm font-semibold text-first tabular-nums">
                    {formatRupiah(product.price)}
                </p>
                <div className="flex items-center justify-center gap-1 text-sm tabular-nums text-muted-foreground">
                    <FiStar aria-hidden="true" className="text-link fill-link" />
                    <span>{product.rating.toFixed(1)}</span>
                </div>
            </div>
        </Link>
    );
}

export const TopProductsSection = () => {
    const featuredProducts = PRODUCTS.filter((product) => product.featured);

    return (
        <section id="featured-products" className="py-16 px-4">
            <div className="container mx-auto">
                <div className="text-center mb-12 max-w-xl mx-auto">
                    <h2 className="text-3xl font-bold text-foreground mb-3">
                        Top Selling <span className="text-link">Best</span>{" "}
                        <span className="text-first">Products</span>
                    </h2>
                    <p className="text-muted-foreground">
                        Hand-picked thrift favorites ready to ship
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {featuredProducts.map((product) => (
                        <FeaturedProductCard key={product.id} product={product} />
                    ))}
                </div>

                <div className="mt-10 text-center">
                    <Link to="/product" className="click-button text-sm">
                        View All Products
                    </Link>
                </div>
            </div>
        </section>
    );
};
