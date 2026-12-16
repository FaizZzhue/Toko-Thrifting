import { Link } from "react-router-dom";
import { FiFacebook, FiInstagram, FiMap, FiPhone, FiTwitter } from "react-icons/fi";
import logo from "@/assets/logo-preview.webp";
import { FOOTER_SECTIONS, SOCIAL_LINKS } from "@/constants/navigation";

const SOCIAL_ICON_MAP = {
    facebook: FiFacebook,
    instagram: FiInstagram,
    twitter: FiTwitter,
    map: FiMap,
    phone: FiPhone,
};

function FooterBrandColumn() {
    return (
        <div className="lg:col-span-4">
            <Link to="/" className="inline-block mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link rounded-sm">
                <img src={logo} alt="Thrift Heaven Logo" className="h-14 md:h-16 w-auto" />
            </Link>
            <div className="mb-5">
                <h2 className="text-link font-bold text-xl">Stay Updated</h2>
                <p className="mt-1 text-base text-white/85 md:w-3/4">
                    Sign up for our newsletter to get notified about fresh thrift drops.
                </p>
            </div>
            <Link
                to="/#newsletter"
                className="inline-flex items-center justify-center rounded-sm bg-link px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-link/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
                Subscribe
            </Link>
        </div>
    );
}

function FooterSocialLinks() {
    return (
        <div>
            <h3 className="mb-4 text-lg font-medium uppercase text-white">Find Us</h3>
            <div className="flex flex-wrap gap-5">
                {SOCIAL_LINKS.map((social) => {
                    const Icon = SOCIAL_ICON_MAP[social.iconKey];
                    return (
                        <a
                            key={social.name}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={social.name}
                            className="inline-flex rounded-sm p-1 text-link transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                        >
                            <Icon aria-hidden="true" className="text-2xl" />
                        </a>
                    );
                })}
            </div>
        </div>
    );
}

export const Footer = () => {
    return (
        <footer className="bg-first text-white">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-14">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
                    <FooterBrandColumn />
                    <div className="lg:col-span-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {Object.entries(FOOTER_SECTIONS).map(([category, items]) => (
                                <div key={category}>
                                    <h3 className="mb-4 text-lg font-medium uppercase text-white">{category}</h3>
                                    <ul className="space-y-3">
                                        {items.map((item) => (
                                            <li key={item.name}>
                                                <Link
                                                    to={item.href}
                                                    className="text-white/75 transition-colors hover:text-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link rounded-sm"
                                                >
                                                    {item.name}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                            <FooterSocialLinks />
                        </div>
                    </div>
                </div>
                <div className="mt-10 border-t border-white/20 pt-4 flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-white/70">
                    <p>&copy; {new Date().getFullYear()} Thrift Heaven. All rights reserved.</p>
                    <p>
                        Created by <span className="text-link font-medium">FaizZzHue</span>
                    </p>
                </div>
            </div>
        </footer>
    );
};
