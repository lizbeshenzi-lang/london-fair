import { Play, ExternalLink } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const showcaseItems = [
  {
    type: "video",
    title: "Studio Session",
    category: "Behind the Scenes",
  },
  {
    type: "album",
    title: "Latest Release",
    category: "Music Production",
  },
  {
    type: "video",
    title: "Music Video",
    category: "Visual Production",
  },
  {
    type: "photo",
    title: "Artist Photoshoot",
    category: "Creative Direction",
  },
];

export const ShowcaseSection = () => {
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
              Our Work
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-7xl text-foreground leading-none font-bold">
              VISUAL REEL<span className="text-primary">.</span>
            </h2>
          </div>
          <a
            href="/projects"
            className="inline-flex items-center gap-2 text-foreground hover:text-primary transition-colors group"
          >
            <span className="font-body text-sm uppercase tracking-wider">
              View all projects
            </span>
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {showcaseItems.map((item, index) => (
            <div
              key={index}
              className={`group relative overflow-hidden rounded-sm cursor-pointer transition-all duration-700 ${
                index === 0 ? "md:col-span-2 md:row-span-2" : ""
              } ${isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
              style={{ transitionDelay: `${300 + index * 100}ms` }}
            >
              <div
                className={`${
                  index === 0 ? "aspect-square" : "aspect-video"
                } bg-gradient-card relative`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    {item.type === "video" && (
                      <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300">
                        <Play className="w-6 h-6 text-primary fill-primary" />
                      </div>
                    )}
                    {item.type === "album" && (
                      <div className="w-24 h-24 rounded-sm bg-secondary border border-border rotate-12 group-hover:rotate-0 transition-transform duration-500" />
                    )}
                    {item.type === "photo" && (
                      <div className="w-20 h-28 rounded-sm bg-secondary border border-border group-hover:scale-105 transition-transform duration-500" />
                    )}
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="font-body text-xs uppercase tracking-wider text-primary">
                    {item.category}
                  </span>
                  <h3 className="font-display text-xl text-foreground mt-1 font-semibold">
                    {item.title}
                  </h3>
                </div>

                <div className="absolute inset-0 border border-transparent group-hover:border-primary/30 rounded-sm transition-colors duration-300" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="font-body text-foreground/40 text-sm">
            Full portfolio coming soon. These are placeholder concepts.
          </p>
        </div>
      </div>
    </section>
  );
};
