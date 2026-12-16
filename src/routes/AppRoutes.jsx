import { Navigate, Route, Routes } from "react-router-dom";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Product } from "@/pages/Product";
import { Review } from "@/pages/Review";
import { Contact } from "@/pages/Contact";
import { NotFound } from "@/pages/NotFound";

export function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hero" element={<Navigate to="/" replace />} />
            <Route path="/about" element={<About />} />
            <Route path="/product" element={<Product />} />
            <Route path="/review" element={<Review />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}
