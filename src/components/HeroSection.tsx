import { useState, useEffect } from "react";
import heroSlide1 from "@/assets/hero-slide-1.jpg";
import heroSlide2 from "@/assets/hero-slide-2.jpg";
import heroSlide3 from "@/assets/hero-slide-3.jpg";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const slides = [
  {
    image: heroSlide1,
    headline: "SOUND. CRAFT. PRECISION.",
    subtext: "Where London's creative edge meets world-class production",
  },
  {
    image: heroSlide2,
    headline: "BORN IN THE STUDIO.",
    subtext: "Premium recording from Shoreditch to the global stage",
  },
  {
    image: heroSlide3,
    headline: "HEARD WORLDWIDE.",
    subtext: "From London's underground to international airwaves",
  },
];

export const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden grain-overlay">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-all duration-1000 ${
            currentSlide === index
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105"
          }`}
        >
          <img
            src={slide.image}
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/40" />
        </div>
      ))}

      <div className="relative z-10 h-full flex flex-col justify-end pb-24 lg:pb-32 container mx-auto px-6 lg:px-12">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute bottom-24 lg:bottom-32 left-6 lg:left-12 right-6 lg:right-auto max-w-4xl transition-all duration-700 ${
              currentSlide === index
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8 pointer-events-none"
            }`}
          >
            <h1 className="font-display text-5xl sm:text-7xl lg:text-9xl text-foreground leading-none mb-4 lg:mb-6 font-extrabold">
              {slide.headline.split(".").map((part, i) => (
                <span key={i}>
                  {part}
                  {i < slide.headline.split(".").length - 1 && (
                    <span className="text-primary">.</span>
                  )}
                </span>
              ))}
            </h1>
            <p className="font-body text-lg lg:text-2xl text-foreground/70 mb-8 max-w-xl">
              {slide.subtext}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/book"
                className="group inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 font-display text-xl tracking-wider uppercase hover:shadow-glow-blue transition-all duration-300"
              >
                Start a Project
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/studio"
                className="inline-flex items-center gap-3 border border-foreground/30 text-foreground px-8 py-4 font-display text-xl tracking-wider uppercase hover:border-primary hover:text-primary transition-all duration-300"
              >
                Explore Studio
              </Link>
            </div>
          </div>
        ))}

        <div className="absolute bottom-8 right-6 lg:right-12 flex gap-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-12 h-1 transition-all duration-300 ${
                currentSlide === index
                  ? "bg-primary"
                  : "bg-foreground/30 hover:bg-foreground/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-2 animate-float">
        <span className="font-body text-xs uppercase tracking-widest text-foreground/50">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-foreground/50 to-transparent" />
      </div>
    </section>
  );
};
