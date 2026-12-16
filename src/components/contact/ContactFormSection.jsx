import { useState } from "react";

const INITIAL_FORM = { name: "", email: "", subject: "", message: "" };

export const ContactFormSection = () => {
    const [form, setForm] = useState(INITIAL_FORM);
    const [status, setStatus] = useState({ type: "idle", message: "" });

    const handleChange = (field) => (event) => {
        setForm((prev) => ({ ...prev, [field]: event.target.value }));
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!form.name.trim() || !form.email.includes("@") || !form.message.trim()) {
            setStatus({
                type: "error",
                message: "Please provide your name, a valid email, and a message.",
            });
            return;
        }
        // TODO(BE): Send inquiry to POST /api/contact; see docs/API-CONTRACT.md
        setStatus({
            type: "success",
            message: "Message sent! Our team will reply within 1 business day.",
        });
        setForm(INITIAL_FORM);
    };

    return (
        <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-4 rounded-xl border border-border bg-card p-6 sm:p-8"
        >
            <h2 className="text-2xl font-bold text-card-foreground">Send a Message</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                    <label htmlFor="contact-name" className="block text-sm font-medium text-foreground mb-1">
                        Name
                    </label>
                    <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={handleChange("name")}
                        placeholder="Your full name"
                        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                    />
                </div>
                <div>
                    <label htmlFor="contact-email" className="block text-sm font-medium text-foreground mb-1">
                        Email
                    </label>
                    <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={handleChange("email")}
                        placeholder="you@example.com"
                        className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                    />
                </div>
            </div>

            <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-foreground mb-1">
                    Subject
                </label>
                <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={handleChange("subject")}
                    placeholder="Order inquiry, sizing, shipping..."
                    className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                />
            </div>

            <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-foreground mb-1">
                    Message
                </label>
                <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={handleChange("message")}
                    placeholder="Write your message here..."
                    className="w-full rounded-lg border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link"
                />
            </div>

            {status.message && (
                <p
                    role="status"
                    className={status.type === "error" ? "text-sm text-destructive" : "text-sm text-first font-medium"}
                >
                    {status.message}
                </p>
            )}

            <button type="submit" className="click-button text-sm">
                Send Message
            </button>
        </form>
    );
};
