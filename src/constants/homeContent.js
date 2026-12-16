import adidas from "@/assets/brand/adidas-logo.webp";
import asics from "@/assets/brand/asics-logo.webp";
import carhartt from "@/assets/brand/carhartt-logo.webp";
import stussy from "@/assets/brand/stussy-logo.webp";
import nike from "@/assets/brand/nike-logo.webp";
import tnf from "@/assets/brand/north-face-logo.webp";
import puma from "@/assets/brand/puma-logo.webp";
import stone from "@/assets/brand/stone-island-logo.webp";

export const BRAND_LOGOS = [
    { name: "Adidas", src: adidas },
    { name: "ASICS", src: asics },
    { name: "Carhartt", src: carhartt },
    { name: "Stussy", src: stussy },
    { name: "Nike", src: nike },
    { name: "The North Face", src: tnf },
    { name: "Puma", src: puma },
    { name: "Stone Island", src: stone },
];

export const PURPOSE_ITEMS = [
    {
        id: "curated-impact",
        accentClass: "bg-link",
        title: "Curated for Quality",
        description:
            "Every pre-loved garment is hand-inspected, cleaned, and graded so you get standout streetwear at fair prices.",
    },
    {
        id: "circular-style",
        accentClass: "bg-first",
        title: "In Sync With Your Style",
        description:
            "From vintage workwear to everyday essentials, we keep fashion circular without compromising individuality.",
    },
];

export const FEATURE_STEPS = [
    {
        id: "browse",
        badgeClass: "bg-badge-stone",
        iconKey: "bag",
        title: "Find Your Favorite Style",
        description:
            "Browse our curated thrift collection and filter by category or keyword to match your vibe.",
    },
    {
        id: "order",
        badgeClass: "bg-badge-rose",
        iconKey: "package",
        title: "Easy Order Process",
        description:
            "Check item size, condition grade, and details transparently before confirming your order.",
    },
    {
        id: "ship",
        badgeClass: "bg-badge-amber",
        iconKey: "truck",
        title: "Fast & Careful Shipping",
        description:
            "Each piece is neatly packed and dispatched promptly right to your doorstep.",
    },
];
