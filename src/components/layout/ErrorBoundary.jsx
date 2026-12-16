import { Component } from "react";

export class ErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return (
                <main className="flex min-h-[70vh] flex-col items-center justify-center px-4 pt-24 text-center">
                    <h1 className="text-3xl font-bold text-foreground">Something went wrong</h1>
                    <p className="mt-2 max-w-md text-muted-foreground">
                        An unexpected error occurred while rendering this page.
                    </p>
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="click-button mt-6 text-sm"
                    >
                        Reload Page
                    </button>
                </main>
            );
        }
        return this.props.children;
    }
}
