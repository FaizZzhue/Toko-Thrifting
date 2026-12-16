import { Suspense, lazy } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

const Home = lazy(() => import("@/pages/Home").then((m) => ({ default: m.Home })));
const About = lazy(() => import("@/pages/About").then((m) => ({ default: m.About })));
const Product = lazy(() => import("@/pages/Product").then((m) => ({ default: m.Product })));
const ProductDetail = lazy(() =>
    import("@/pages/ProductDetail").then((m) => ({ default: m.ProductDetail }))
);
const Review = lazy(() => import("@/pages/Review").then((m) => ({ default: m.Review })));
const Contact = lazy(() => import("@/pages/Contact").then((m) => ({ default: m.Contact })));
const NotFound = lazy(() => import("@/pages/NotFound").then((m) => ({ default: m.NotFound })));

function PageLoader() {
    return (
        <div role="status" className="flex min-h-[60vh] items-center justify-center pt-20">
            <span className="text-sm font-medium text-muted-foreground">Loading...</span>
        </div>
    );
}

export function AppRoutes() {
    return (
        <Suspense fallback={<PageLoader />}>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/hero" element={<Navigate to="/" replace />} />
                <Route path="/about" element={<About />} />
                <Route path="/product" element={<Product />} />
                <Route path="/product/:id" element={<ProductDetail />} />
                <Route path="/review" element={<Review />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="*" element={<NotFound />} />
            </Routes>
        </Suspense>
    );
}
