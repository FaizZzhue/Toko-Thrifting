import { BrowserRouter } from "react-router-dom";
import { Navbar } from "@/components/layout/NavBar";
import { Footer } from "@/components/layout/Footer";
import { ScrollToTop } from "@/components/layout/ScrollToTop";
import { AppRoutes } from "@/routes/AppRoutes";

function App() {
    return (
        <BrowserRouter>
            <ScrollToTop />
            <div className="flex min-h-screen flex-col">
                <Navbar />
                <div className="flex-1">
                    <AppRoutes />
                </div>
                <Footer />
            </div>
        </BrowserRouter>
    );
}

export default App;
