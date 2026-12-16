export const VISION_CARDS = [
    {
        id: "stand-for",
        title: "What We Stand For",
        description:
            "Our mission is to make sustainable fashion simple and personal by pairing curated pre-loved picks with honest condition grading.",
        fullWidth: false,
    },
    {
        id: "got-here",
        title: "How We Got Here",
        description:
            "What started as a passion for hunting vintage streetwear has grown into a trusted storefront serving thrift enthusiasts everywhere.",
        fullWidth: false,
    },
    {
        id: "stylists",
        title: "Our Curators",
        description:
            "Our curation team inspects every stitch, fabric, and label so each piece arrives clean, authentic, and ready to wear.",
        fullWidth: true,
    },
];

// TODO(BE): Replace static store metrics with GET /api/store/stats when backend exists
export const STORE_STATS = [
    { id: "available", iconKey: "shirt", title: "Curated Pieces", value: "1,500+" },
    { id: "incoming", iconKey: "box", title: "Weekly Drops", value: "50+" },
    { id: "customers", iconKey: "user", title: "Happy Shoppers", value: "270+" },
    { id: "reviews", iconKey: "review", title: "Verified Reviews", value: "99+" },
    { id: "sustainable", iconKey: "recycle", title: "Pre-Loved Items", value: "100%" },
    { id: "orders", iconKey: "cart", title: "Orders Shipped", value: "350+" },
];

export const CONTACT_DETAILS = [
    {
        id: "address",
        iconKey: "map",
        label: "Store Address",
        value: "Jl. Thrift Avenue No. 24, Bandung, Indonesia",
    },
    {
        id: "hours",
        iconKey: "clock",
        label: "Opening Hours",
        value: "Mon - Sun, 10:00 - 21:00 WIB",
    },
    {
        id: "phone",
        iconKey: "phone",
        label: "WhatsApp & Phone",
        value: "+62 812-3456-7890",
    },
    {
        id: "email",
        iconKey: "mail",
        label: "Email",
        value: "hello@thriftheaven.id",
    },
];
