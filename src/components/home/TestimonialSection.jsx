import { Link } from "react-router-dom";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { INITIAL_TESTIMONIALS } from "@/constants/testimonials";

const SLIDER_SETTINGS = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
        { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 1 } },
        { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1 } },
    ],
};

function TestimonialCard({ review }) {
    return (
        <article className="relative mx-3 my-4 flex flex-col gap-4 rounded-xl border border-warm-border bg-warm-surface p-6">
            <Avatar className="size-11">
                <AvatarFallback className="bg-first text-white text-sm font-semibold">
                    {review.name.slice(0, 2).toUpperCase()}
                </AvatarFallback>
            </Avatar>
            <p className="text-sm leading-relaxed text-muted-foreground">{review.text}</p>
            <h3 className="text-lg font-semibold text-foreground">{review.name}</h3>
            <span
                aria-hidden="true"
                className="pointer-events-none select-none font-serif text-7xl text-first/15 absolute top-2 right-5"
            >
                &rdquo;
            </span>
        </article>
    );
}

export const TestimonialSection = () => {
    return (
        <section className="py-16 px-4">
            <div className="container mx-auto">
                <div className="text-center mb-10 max-w-xl mx-auto">
                    <h2 className="text-3xl font-bold text-foreground mb-3">Testimonials</h2>
                    <p className="text-muted-foreground">What our shoppers are saying</p>
                </div>

                <Slider {...SLIDER_SETTINGS}>
                    {INITIAL_TESTIMONIALS.map((review) => (
                        <div key={review.id}>
                            <TestimonialCard review={review} />
                        </div>
                    ))}
                </Slider>

                <div className="mt-12 text-center">
                    <Link
                        to="/review"
                        className="text-sm font-medium text-first underline-offset-4 hover:text-link hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-link rounded-sm"
                    >
                        Read all reviews or leave yours
                    </Link>
                </div>
            </div>
        </section>
    );
};
