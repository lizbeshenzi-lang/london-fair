import { ComingSoonPage } from "@/components/ComingSoonPage";

const Blog = () => {
  return (
    <ComingSoonPage
      title="BLOG & CULTURE"
      description="Stories from the studio, insights into the London music scene, and perspectives on the culture that drives everything we create."
    >
      <div className="mt-16 space-y-6">
        {[
          { category: "Culture", title: "The London Sound: Grime, Garage & Beyond" },
          { category: "Behind the Scenes", title: "Making of: Studio Sessions Vol. 1" },
          { category: "Industry", title: "Building a Music Career in London" },
        ].map((post, i) => (
          <div
            key={i}
            className="flex gap-6 p-6 bg-gradient-card border border-border rounded-sm group hover:border-primary/30 transition-colors cursor-pointer"
          >
            <div className="w-32 h-24 bg-secondary rounded-sm flex-shrink-0" />
            <div>
              <span className="font-body text-xs text-primary uppercase tracking-wider">
                {post.category}
              </span>
              <h3 className="font-display text-xl text-foreground mt-1 group-hover:text-primary transition-colors font-semibold">
                {post.title}
              </h3>
              <p className="font-body text-sm text-foreground/40 mt-2">
                Coming soon...
              </p>
            </div>
          </div>
        ))}
      </div>
    </ComingSoonPage>
  );
};

export default Blog;
