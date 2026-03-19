import { useRef } from "react";
import { ArrowRight, Mic, Music, Radio, Headphones } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const focusAreas = [
  {
    icon: Music,
    title: "Music Production",
    description: "From concept to master, we craft records that define the London sound and beyond.",
  },
  {
    icon: Mic,
    title: "Recording",
    description: "Premium booth sessions with industry-standard equipment and acoustics.",
  },
  {
    icon: Headphones,
    title: "Mixing & Mastering",
    description: "The polish that makes your music compete on global streaming platforms.",
  },
  {
    icon: Radio,
    title: "Artist Development",
    description: "Building careers, not just tracks. Full creative and strategic support.",
  },
];

export const MusicFocusSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 lg:py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div
          className={`flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div>
            <span className="inline-block font-display text-sm uppercase tracking-[0.3em] text-primary mb-4">
              Our Focus
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl text-foreground leading-none font-bold">
              MUSIC FIRST<span className="text-primary">.</span>
            </h2>
            <p className="font-body text-lg text-foreground/60 mt-4 max-w-xl">
              Rooted in London's diverse music culture. Powered by an
              unrelenting creative drive. We don't just produce music — we shape sound.
            </p>
          </div>
          <div className="flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors cursor-pointer group">
            <span className="font-body text-sm uppercase tracking-wider">
              Scroll to explore
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-6 scrollbar-hide snap-x snap-mandatory"
        >
          {focusAreas.map((area, index) => (
            <div
              key={area.title}
              className={`flex-shrink-0 w-80 lg:w-96 snap-start transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div className="group h-full bg-gradient-card border border-border rounded-sm p-8 hover:border-primary/50 transition-all duration-500 hover-lift">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <area.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-2xl text-foreground mb-3 font-semibold">
                  {area.title}
                </h3>
                <p className="font-body text-foreground/60 leading-relaxed">
                  {area.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="font-body text-sm uppercase tracking-wider">
                    Learn more
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div
          className={`mt-16 p-8 lg:p-12 bg-secondary/50 border border-border rounded-sm relative overflow-hidden transition-all duration-700 delay-500 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h3 className="font-display text-3xl lg:text-4xl text-foreground font-bold">
                LONDON TO THE WORLD<span className="text-primary">.</span>
              </h3>
              <p className="font-body text-foreground/60 mt-2 max-w-xl">
                We carry the sound of the city. From grime to garage, drill to
                electronic — London's rich musical heritage runs through
                every production we touch.
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-display text-6xl lg:text-8xl text-primary/20 font-extrabold">+44</span>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-primary/5 to-transparent pointer-events-none" />
        </div>
      </div>
    </section>
  );
};
