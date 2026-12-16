import { useEffect } from "react";
import { Link } from "react-router-dom";
import { FiShoppingBag, FiTrash2, FiX } from "react-icons/fi";
import { useCart } from "@/context/CartContext";
import { buildWhatsAppCheckoutUrl, formatRupiah } from "@/constants/products";

function CartItemRow({ item, onRemove }) {
    return (
        <li className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
            <img
                src={item.img}
                alt={item.alt}
                width={64}
                height={64}
                className="size-16 shrink-0 rounded-md bg-warm-surface/60 object-contain p-1"
            />
            <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-card-foreground">{item.title}</p>
                <p className="text-xs text-muted-foreground">
                    Size {item.size} · {item.condition}
                </p>
                <p className="mt-1 text-sm font-bold text-first tabular-nums">
                    {formatRupiah(item.price)}
                </p>
            </div>
            <button
                type="button"
                onClick={() => onRemove(item.id)}
                aria-label={`Remove ${item.title} from bag`}
                className="rounded-md p-2 text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
            >
                <FiTrash2 aria-hidden="true" className="size-4" />
            </button>
        </li>
    );
}

export const CartDrawer = () => {
    const { items, isOpen, totalPrice, closeCart, removeItem, clearCart } = useCart();

    useEffect(() => {
        if (!isOpen) return undefined;
        const onKeyDown = (event) => {
            if (event.key === "Escape") closeCart();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [isOpen, closeCart]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
            <button
                type="button"
                aria-label="Close shopping bag backdrop"
                onClick={closeCart}
                className="fixed inset-0 bg-black/45"
            />
            <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-background shadow-xl">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                    <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
                        <FiShoppingBag aria-hidden="true" className="text-first" />
                        <span>Your Bag ({items.length})</span>
                    </h2>
                    <button
                        type="button"
                        onClick={closeCart}
                        aria-label="Close shopping bag"
                        className="rounded-md p-2 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                    >
                        <FiX aria-hidden="true" className="size-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-5">
                    {items.length === 0 ? (
                        <div className="flex h-full flex-col items-center justify-center text-center space-y-3">
                            <p className="text-base font-medium text-foreground">Your bag is empty</p>
                            <p className="text-sm text-muted-foreground">
                                Each thrift piece is 1-of-1. Add your favorites before they are gone.
                            </p>
                            <Link to="/product" onClick={closeCart} className="click-button text-sm">
                                Explore Catalog
                            </Link>
                        </div>
                    ) : (
                        <ul className="space-y-3">
                            {items.map((item) => (
                                <CartItemRow key={item.id} item={item} onRemove={removeItem} />
                            ))}
                        </ul>
                    )}
                </div>

                {items.length > 0 && (
                    <div className="border-t border-border p-5 space-y-3">
                        <div className="flex items-center justify-between text-base font-semibold">
                            <span>Subtotal</span>
                            <span className="text-first tabular-nums">{formatRupiah(totalPrice)}</span>
                        </div>
                        <a
                            href={buildWhatsAppCheckoutUrl(items)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="click-button w-full text-sm"
                        >
                            Checkout via WhatsApp
                        </a>
                        <button
                            type="button"
                            onClick={clearCart}
                            className="w-full rounded-full border border-border py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                        >
                            Clear Bag
                        </button>
                    </div>
                )}
            </aside>
        </div>
    );
};
