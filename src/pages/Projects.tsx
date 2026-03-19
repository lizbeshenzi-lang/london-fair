import { ComingSoonPage } from "@/components/ComingSoonPage";

const Projects = () => {
  return (
    <ComingSoonPage
      title="PROJECTS"
      description="A curated showcase of our finest work. Albums, singles, collaborations, and productions that have shaped the sound of London and beyond."
    >
      <div className="mt-16">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {["All", "Albums", "Singles", "Collaborations", "Film Scores"].map(
            (filter) => (
              <button
                key={filter}
                className="flex-shrink-0 px-6 py-2 border border-border rounded-full font-body text-sm text-foreground/60 hover:border-primary hover:text-primary transition-colors"
              >
                {filter}
              </button>
            )
          )}
        </div>
      </div>
    </ComingSoonPage>
  );
};

export default Projects;
