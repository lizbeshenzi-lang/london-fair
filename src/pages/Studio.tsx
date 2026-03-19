import { ComingSoonPage } from "@/components/ComingSoonPage";
import { Mic, Headphones, Volume2 } from "lucide-react";

const Studio = () => {
  return (
    <ComingSoonPage
      title="THE STUDIO"
      description="Step inside Blackfriar's state-of-the-art recording facility in Shoreditch, London. Acoustically designed spaces, industry-grade equipment, and the creative energy to bring your vision to life."
    >
      <div className="mt-16 grid md:grid-cols-3 gap-6">
        {[
          { icon: Mic, title: "Recording Booth", desc: "Acoustically treated vocal booth" },
          { icon: Headphones, title: "Control Room", desc: "Pro-grade mixing environment" },
          { icon: Volume2, title: "Live Room", desc: "Full band recording space" },
        ].map((room, i) => (
          <div
            key={i}
            className="p-8 bg-gradient-card border border-border rounded-sm group hover:border-primary/30 transition-colors"
          >
            <room.icon className="w-10 h-10 text-primary mb-6" />
            <h3 className="font-display text-2xl text-foreground mb-2 font-semibold">
              {room.title}
            </h3>
            <p className="font-body text-foreground/60">{room.desc}</p>
          </div>
        ))}
      </div>
    </ComingSoonPage>
  );
};

export default Studio;
