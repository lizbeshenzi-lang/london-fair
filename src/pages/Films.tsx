import { ComingSoonPage } from "@/components/ComingSoonPage";
import { Play } from "lucide-react";

const Films = () => {
  return (
    <ComingSoonPage
      title="FILMS & VISUALS"
      description="Visual storytelling that captures the essence of the music. Music videos, documentaries, live sessions, and creative visual content from the Blackfriar studio."
    >
      <div className="mt-16 grid md:grid-cols-2 gap-6">
        {["Music Videos", "Documentaries", "Live Sessions", "BTS Content"].map(
          (category, i) => (
            <div
              key={i}
              className="aspect-video bg-gradient-card border border-border rounded-sm flex items-center justify-center relative overflow-hidden group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary/30 group-hover:scale-110 transition-all duration-300 z-10">
                <Play className="w-6 h-6 text-primary fill-primary" />
              </div>
              <div className="absolute bottom-6 left-6 z-10">
                <span className="font-display text-xl text-foreground font-semibold">
                  {category}
                </span>
              </div>
            </div>
          )
        )}
      </div>
    </ComingSoonPage>
  );
};

export default Films;
