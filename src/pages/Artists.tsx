import { ComingSoonPage } from "@/components/ComingSoonPage";

const Artists = () => {
  return (
    <ComingSoonPage
      title="ARTISTS"
      description="Discover the talented voices and creative minds that call Blackfriar home. From emerging talent to established names, our roster represents the best of London's diverse music scene."
    >
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="aspect-square bg-gradient-card border border-border rounded-sm flex items-center justify-center relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="font-display text-6xl text-foreground/10">
              {String.fromCharCode(64 + i)}
            </span>
            <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="font-body text-xs text-primary uppercase tracking-wider">
                Artist {i}
              </span>
            </div>
          </div>
        ))}
      </div>
    </ComingSoonPage>
  );
};

export default Artists;
