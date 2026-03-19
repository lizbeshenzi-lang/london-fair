import { useScrollReveal } from "@/hooks/useScrollReveal";

export const AboutSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 lg:py-32 relative grain-overlay">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div
            className={`transition-all duration-700 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"
            }`}
          >
            <span className="inline-block font-display text-sm uppercase tracking-[0.3em] text-primary mb-4">
              About Blackfriar
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl text-foreground leading-none mb-6 font-bold">
              CRAFT<span className="text-primary">.</span> SOUND
              <span className="text-primary">.</span> VISION
              <span className="text-primary">.</span>
            </h2>
          </div>

          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
          >
            <p className="font-body text-lg lg:text-xl text-foreground/80 leading-relaxed">
              Blackfriar Studios is a London-based creative studio
              rooted in music, culture, and visual storytelling. From Shoreditch's
              creative pulse to global ambition, we build sound and visuals that
              move people — not just playlists.
            </p>
            <p className="font-body text-foreground/60 leading-relaxed">
              We are the bridge between underground talent and polished,
              world-ready productions. Our studio is where ideas get shaped,
              refined, and released into the world.
            </p>
            <div className="flex items-center gap-4 pt-4">
              <div className="h-px flex-1 bg-border" />
              <span className="font-display text-sm tracking-wider text-primary">
                SHOREDITCH, LONDON
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-gradient-glow opacity-30 pointer-events-none" />
    </section>
  );
};
