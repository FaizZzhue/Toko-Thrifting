import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { FiShoppingBag } from "react-icons/fi";
import { HiMenu, HiX } from "react-icons/hi";
import logo from "@/assets/logo.webp";
import { NAV_ITEMS } from "@/constants/navigation";
import { useCart } from "@/context/CartContext";
import { cn } from "@/lib/utils";

function DesktopNavLinks() {
    return (
        <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
                <NavLink
                    key={item.href}
                    to={item.href}
                    end={item.href === "/"}
                    className={({ isActive }) =>
                        cn(
                            "relative font-medium transition-colors duration-200 hover:text-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link rounded-sm",
                            "after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-link after:transition-[width] after:duration-200",
                            isActive ? "text-link after:w-full" : "after:w-0 hover:after:w-full"
                        )
                    }
                >
                    {item.name}
                </NavLink>
            ))}
        </div>
    );
}

function MobileMenuDrawer({ onClose }) {
    return (
        <div className="md:hidden bg-background border-t border-border py-4">
            <div className="container mx-auto px-4 flex flex-col gap-3">
                {NAV_ITEMS.map((item) => (
                    <NavLink
                        key={item.href}
                        to={item.href}
                        end={item.href === "/"}
                        onClick={onClose}
                        className={({ isActive }) =>
                            cn(
                                "block py-2 text-sm font-medium transition-colors hover:text-link",
                                isActive ? "text-link" : "text-foreground"
                            )
                        }
                    >
                        {item.name}
                    </NavLink>
                ))}
                <Link to="/product" onClick={onClose} className="click-button w-full text-sm mt-2">
                    Shop Now
                </Link>
            </div>
        </div>
    );
}

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const { totalItems, openCart } = useCart();

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 10);
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-40 border-b border-border bg-background/95 shadow-sm transition-colors duration-200",
                isScrolled ? "text-first" : "text-foreground"
            )}
        >
            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-first focus:px-4 focus:py-2 focus:text-sm focus:text-white"
            >
                Skip to main content
            </a>
            <nav aria-label="Main navigation" className="container mx-auto flex h-16 md:h-20 items-center justify-between px-4">
                <Link to="/" className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link rounded-sm">
                    <img src={logo} alt="Thrift Heaven Home" width={120} height={64} className="h-14 md:h-16 w-auto object-contain" />
                </Link>

                <DesktopNavLinks />

                <div className="flex items-center gap-3">
                    <button
                        type="button"
                        onClick={openCart}
                        aria-label={`Open shopping bag (${totalItems} items)`}
                        className="relative rounded-full p-2.5 text-foreground transition-colors hover:bg-muted hover:text-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                    >
                        <FiShoppingBag aria-hidden="true" className="size-5" />
                        {totalItems > 0 && (
                            <span className="absolute -right-0.5 -top-0.5 flex size-5 items-center justify-center rounded-full bg-link text-[11px] font-bold text-white tabular-nums">
                                {totalItems}
                            </span>
                        )}
                    </button>

                    <Link to="/product" className="hidden md:inline-flex click-button text-sm">
                        Shop Now
                    </Link>

                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={isMenuOpen}
                        className="md:hidden rounded-md p-2 text-foreground hover:text-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                    >
                        {isMenuOpen ? <HiX aria-hidden="true" className="size-6" /> : <HiMenu aria-hidden="true" className="size-6" />}
                    </button>
                </div>
            </nav>

            {isMenuOpen && <MobileMenuDrawer onClose={() => setIsMenuOpen(false)} />}
        </header>
    );
};
