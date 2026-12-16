import { AboutSection } from "@/components/about/AboutSection";
import { VisionSection } from "@/components/about/VisionSection";
import { StorySection } from "@/components/about/StorySection";

export const About = () => {
    return (
        <main className="min-h-screen overflow-x-hidden">
            <AboutSection />
            <VisionSection />
            <StorySection />
        </main>
    );
};
