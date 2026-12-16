import { createContext, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "thrift-heaven-cart-v1";
const CartContext = createContext(null);

function loadStoredCart() {
    try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export function CartProvider({ children }) {
    const [items, setItems] = useState(loadStoredCart);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            // Ignore storage quota errors in restricted browsing modes
        }
    }, [items]);

    const addItem = (product) => {
        setItems((prev) => (prev.some((entry) => entry.id === product.id) ? prev : [...prev, product]));
        setIsOpen(true);
    };

    const removeItem = (productId) => {
        setItems((prev) => prev.filter((entry) => entry.id !== productId));
    };

    const clearCart = () => setItems([]);
    const hasItem = (productId) => items.some((entry) => entry.id === productId);
    const totalPrice = items.reduce((sum, entry) => sum + entry.price, 0);

    return (
        <CartContext.Provider
            value={{
                items,
                isOpen,
                totalItems: items.length,
                totalPrice,
                openCart: () => setIsOpen(true),
                closeCart: () => setIsOpen(false),
                addItem,
                removeItem,
                clearCart,
                hasItem,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
