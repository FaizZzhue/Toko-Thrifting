import { Link } from "react-router-dom";
import { usePageMeta } from "@/hooks/usePageMeta";

export const NotFound = () => {
    usePageMeta({
        title: "Page Not Found",
        description: "The page you requested could not be found on Thrift Heaven.",
    });

    return (
        <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-24 text-center">
            <p className="text-sm font-semibold uppercase tracking-wide text-link">Error 404</p>
            <h1 className="mt-2 text-4xl font-bold text-foreground">Page Not Found</h1>
            <p className="mt-3 max-w-md text-muted-foreground">
                The page you are looking for does not exist or may have been moved.
            </p>
            <Link to="/" className="click-button mt-6 text-sm">
                Back to Home
            </Link>
        </main>
    );
};
