import { ContactInfoSection } from "@/components/contact/ContactInfoSection";
import { ContactFormSection } from "@/components/contact/ContactFormSection";
import { usePageMeta } from "@/hooks/usePageMeta";

export const Contact = () => {
    usePageMeta({
        title: "Contact Us",
        description: "Get in touch with Thrift Heaven in Bandung for sizing questions, orders, or support.",
    });

    return (
        <main className="min-h-screen overflow-x-hidden pt-28 pb-20 px-4">
            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                <ContactInfoSection />
                <ContactFormSection />
            </div>
        </main>
    );
};
