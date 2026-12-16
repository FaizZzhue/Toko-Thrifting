import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import { AppRoutes } from "@/routes/AppRoutes";

function App() {
    return (
        <BrowserRouter>
            <CartProvider>
                <ScrollToTop />
                <div className="flex min-h-screen flex-col">
                    <Navbar />
                    <div id="main-content" className="flex-1">
                        <ErrorBoundary>
                            <AppRoutes />
                        </ErrorBoundary>
                    </div>
                    <Footer />
                </div>
                <CartDrawer />
            </CartProvider>
        </BrowserRouter>
    );
}

export default App;
