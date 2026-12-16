import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiCheck, FiShoppingBag, FiStar } from "react-icons/fi";
import { PRODUCTS, buildWhatsAppCheckoutUrl, formatRupiah } from "@/constants/products";
import { useCart } from "@/context/CartContext";
import { usePageMeta } from "@/hooks/usePageMeta";

function SpecRow({ label, value }) {
    return (
        <div className="flex items-start justify-between gap-4 border-b border-border py-2.5 text-sm">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right font-medium text-foreground">{value}</dd>
        </div>
    );
}

export const ProductDetail = () => {
    const { id } = useParams();
    const product = PRODUCTS.find((item) => String(item.id) === id);
    const { addItem, hasItem, openCart } = useCart();

    usePageMeta({
        title: product ? product.title : "Product Not Found",
        description: product
            ? `${product.title} (${product.era}, ${product.material}, size ${product.size}) — ${product.conditionNotes}`
            : "Product not found in Thrift Heaven catalog.",
    });

    if (!product) {
        return (
            <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-24 text-center">
                <h1 className="text-3xl font-bold text-foreground">Product Not Found</h1>
                <Link to="/product" className="click-button mt-6 text-sm">
                    Back to Catalog
                </Link>
            </main>
        );
    }

    const inBag = hasItem(product.id);

    return (
        <main className="min-h-screen overflow-x-hidden px-4 pt-28 pb-20">
            <div className="container mx-auto max-w-5xl">
                <Link
                    to="/product"
                    className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-link"
                >
                    <FiArrowLeft aria-hidden="true" />
                    <span>Back to Catalog</span>
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                    <div className="flex aspect-square items-center justify-center rounded-2xl border border-warm-border bg-warm-surface/60 p-8">
                        <img
                            src={product.img}
                            alt={product.alt}
                            width={480}
                            height={480}
                            className="h-full w-full object-contain"
                        />
                    </div>

                    <div className="space-y-5">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="rounded-full bg-first/10 px-3 py-1 font-medium text-first">
                                {product.category}
                            </span>
                            <span className="rounded-full border border-warm-border bg-warm-surface px-3 py-1 font-medium text-warm-heading">
                                {product.condition}
                            </span>
                            <span className="rounded-full bg-muted px-3 py-1 text-muted-foreground">
                                1-of-1 Vintage Stock
                            </span>
                        </div>

                        <div>
                            <h1 className="text-3xl font-bold text-foreground">{product.title}</h1>
                            <div className="mt-2 flex items-center gap-4">
                                <span className="text-2xl font-bold text-first tabular-nums">
                                    {formatRupiah(product.price)}
                                </span>
                                <span className="inline-flex items-center gap-1 text-sm tabular-nums text-muted-foreground">
                                    <FiStar aria-hidden="true" className="text-link fill-link" />
                                    {product.rating.toFixed(1)}
                                </span>
                            </div>
                        </div>

                        <p className="text-sm leading-relaxed text-muted-foreground">
                            {product.conditionNotes}
                        </p>

                        <dl className="border-t border-border">
                            <SpecRow label="Era" value={product.era} />
                            <SpecRow label="Material" value={product.material} />
                            <SpecRow label="Color" value={product.color} />
                            <SpecRow label="Size" value={product.size} />
                            <SpecRow label="Measurements" value={product.measurements} />
                        </dl>

                        <div className="flex flex-col sm:flex-row gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => (inBag ? openCart() : addItem(product))}
                                className="click-button flex-1 gap-2 text-sm"
                            >
                                {inBag ? <FiCheck aria-hidden="true" /> : <FiShoppingBag aria-hidden="true" />}
                                <span>{inBag ? "View in Bag" : "Add to Bag"}</span>
                            </button>
                            <a
                                href={buildWhatsAppCheckoutUrl([product])}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex flex-1 items-center justify-center rounded-full border border-first px-6 py-2.5 text-sm font-medium text-first transition-colors hover:bg-first hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                            >
                                Order via WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};
