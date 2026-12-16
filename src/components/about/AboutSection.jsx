import bgAbout from "@/assets/bg-hero.webp";

export const AboutSection = () => {
    return (
        <section className="relative h-[60vh] min-h-[380px] w-full pt-16">
            <img
                src={bgAbout}
                alt="Curated racks of vintage clothing at Thrift Heaven"
                className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/55 px-4 text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-white animate-fade-in">
                    About Thrift Heaven
                </h1>
                <p className="mt-3 max-w-xl text-base md:text-lg text-white/85">
                    Giving iconic streetwear and vintage staples a second life.
                </p>
            </div>
        </section>
    );
};
