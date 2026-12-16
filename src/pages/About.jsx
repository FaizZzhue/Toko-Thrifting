import { AboutSection } from "@/components/about/AboutSection";
import { VisionSection } from "@/components/about/VisionSection";
import { StorySection } from "@/components/about/StorySection";
import { usePageMeta } from "@/hooks/usePageMeta";

export const About = () => {
    usePageMeta({
        title: "About Us",
        description:
            "Learn how Thrift Heaven curates, inspects, and grades pre-loved streetwear and vintage garments in Bandung.",
    });

    return (
        <main className="min-h-screen overflow-x-hidden">
            <AboutSection />
            <VisionSection />
            <StorySection />
        </main>
    );
};
