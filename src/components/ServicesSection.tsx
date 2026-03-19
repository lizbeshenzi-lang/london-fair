import { useState } from "react";
import {
  Music2,
  Mic2,
  Sliders,
  Users,
  Video,
  Palette,
} from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    icon: Music2,
    title: "Music Production",
    description:
      "Full-service production from songwriting to final master. We craft sounds that define genres and create records that endure.",
    color: "primary",
  },
  {
    icon: Mic2,
    title: "Recording & Engineering",
    description:
      "Industry-standard recording facilities with acoustically treated rooms and top-tier equipment for pristine captures.",
    color: "accent",
  },
  {
    icon: Sliders,
    title: "Mixing & Mastering",
    description:
      "Professional mix engineering and mastering that makes your music compete on every global streaming platform.",
    color: "primary",
  },
  {
    icon: Users,
    title: "Artist Development",
    description:
      "Comprehensive artist support from branding to release strategy. We build careers, not just catalogues.",
    color: "accent",
  },
  {
    icon: Video,
    title: "Film & Visual Production",
    description:
      "Music videos, documentaries, and visual content that captures the essence of your artistry.",
    color: "primary",
  },
  {
    icon: Palette,
    title: "Creative Direction",
    description:
      "Brand identity, artwork, and visual strategy that positions you as a cultural force.",
    color: "accent",
  },
];

export const ServicesSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-bf-charcoal relative grain-overlay">
      <div className="container mx-auto px-6 lg:px-12">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block font-display text-sm uppercase tracking-[0.3em] text-primary mb-4">
            What We Do
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl text-foreground leading-none font-bold">
            OUR SERVICES<span className="text-primary">.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`stacked-card group transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{
                transitionDelay: `${200 + index * 100}ms`,
                transform:
                  hoveredIndex !== null && hoveredIndex !== index
                    ? "scale(0.98)"
                    : undefined,
              }}
            >
              <div
                className={`relative h-full bg-gradient-card border border-border rounded-sm p-8 overflow-hidden transition-all duration-500 ${
                  hoveredIndex === index
                    ? service.color === "primary"
                      ? "border-primary/50 shadow-glow-blue"
                      : "border-accent/50 shadow-glow-teal"
                    : ""
                }`}
              >
                <div
                  className={`w-14 h-14 rounded-sm flex items-center justify-center mb-6 transition-all duration-300 ${
                    service.color === "primary"
                      ? "bg-primary/10 group-hover:bg-primary/20"
                      : "bg-accent/10 group-hover:bg-accent/20"
                  }`}
                >
                  <service.icon
                    className={`w-7 h-7 ${
                      service.color === "primary"
                        ? "text-primary"
                        : "text-accent"
                    }`}
                  />
                </div>

                <h3 className="font-display text-2xl text-foreground mb-3 font-semibold">
                  {service.title}
                </h3>
                <p className="font-body text-foreground/60 leading-relaxed">
                  {service.description}
                </p>

                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 transition-all duration-500 ${
                    hoveredIndex === index ? "opacity-100" : "opacity-0"
                  } ${
                    service.color === "primary" ? "bg-primary" : "bg-accent"
                  }`}
                />

                <div
                  className={`absolute -bottom-20 -right-20 w-40 h-40 rounded-full blur-3xl transition-opacity duration-500 ${
                    hoveredIndex === index ? "opacity-30" : "opacity-0"
                  } ${
                    service.color === "primary" ? "bg-primary" : "bg-accent"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
