import { Phone, Mail, Instagram } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const FounderSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} className="py-24 lg:py-32 bg-secondary/30 relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          <div
            className={`lg:col-span-2 relative transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div className="aspect-[3/4] bg-gradient-card rounded-sm overflow-hidden border border-border group">
              <div className="w-full h-full flex items-center justify-center bg-bf-charcoal relative">
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute top-1/4 left-1/4 w-32 h-32 rounded-full bg-primary/20 blur-3xl" />
                  <div className="absolute bottom-1/3 right-1/4 w-24 h-24 rounded-full bg-accent/20 blur-2xl" />
                </div>
                <div className="text-center z-10">
                  <span className="font-display text-8xl text-foreground/10">JW</span>
                  <p className="font-body text-sm text-foreground/40 mt-2">Founder Portrait</p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-primary/30 rounded-sm -z-10" />
          </div>

          <div
            className={`lg:col-span-3 space-y-8 transition-all duration-700 delay-300 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <div>
              <span className="inline-block font-display text-sm uppercase tracking-[0.3em] text-primary mb-4">
                The Visionary
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-foreground leading-none font-bold">
                JAMES WHITMORE
              </h2>
              <p className="font-display text-xl text-foreground/50 mt-2">
                Founder & Creative Director
              </p>
            </div>

            <p className="font-body text-lg text-foreground/80 leading-relaxed">
              James Whitmore is a London-born producer, engineer, and
              entrepreneur. With roots in the UK grime and electronic scenes,
              he's spent the last decade building platforms that empower
              emerging voices while delivering world-class production.
            </p>

            <p className="font-body text-foreground/60 leading-relaxed">
              His journey from bedroom producer to studio founder shapes
              Blackfriar's identity: meticulous, forward-thinking, and
              uncompromising. Every mix, every session, every project carries
              the precision of deep craft and the energy of London's streets.
            </p>

            <div className="flex flex-wrap gap-6 pt-4">
              <a
                href="tel:+442071234567"
                className="inline-flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
              >
                <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                  <Phone size={18} />
                </span>
                <span className="font-body">020 7123 4567</span>
              </a>
              <a
                href="mailto:hello@blackfriarstudios.co.uk"
                className="inline-flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
              >
                <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                  <Mail size={18} />
                </span>
                <span className="font-body">hello@blackfriarstudios.co.uk</span>
              </a>
              <a
                href="https://instagram.com/blackfriarstudios"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-foreground hover:text-primary transition-colors group"
              >
                <span className="w-10 h-10 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                  <Instagram size={18} />
                </span>
                <span className="font-body">@blackfriarstudios</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute -top-32 -right-32 w-64 h-64 rounded-full bg-primary/5 blur-3xl" />
    </section>
  );
};
