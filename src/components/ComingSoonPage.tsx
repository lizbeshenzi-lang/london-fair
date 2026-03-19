import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Clock } from "lucide-react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import PageTransition from "./PageTransition";

interface ComingSoonPageProps {
  title: string;
  description: string;
  children?: ReactNode;
}

export const ComingSoonPage = ({
  title,
  description,
  children,
}: ComingSoonPageProps) => {
  return (
    <PageTransition>
      <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-32 pb-24 lg:pt-40 lg:pb-32">
        <div className="container mx-auto px-6 lg:px-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-foreground/60 hover:text-primary transition-colors mb-12 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="font-body text-sm uppercase tracking-wider">
              Back to Home
            </span>
          </Link>

          <div className="max-w-3xl mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
              <Clock className="w-4 h-4 text-primary" />
              <span className="font-body text-sm text-primary uppercase tracking-wider">
                Coming Soon
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl text-foreground leading-none mb-6 font-bold">
              {title}<span className="text-primary">.</span>
            </h1>
            <p className="font-body text-xl text-foreground/60 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="aspect-video bg-gradient-card border border-border rounded-sm flex items-center justify-center group hover:border-primary/30 transition-colors"
              >
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-secondary mx-auto mb-4" />
                  <span className="font-body text-sm text-foreground/30">
                    Content loading...
                  </span>
                </div>
              </div>
            ))}
          </div>

          {children}

          <div className="mt-24 max-w-xl">
            <h3 className="font-display text-2xl text-foreground mb-4 font-semibold">
              GET NOTIFIED
            </h3>
            <p className="font-body text-foreground/60 mb-6">
              Be the first to know when this page goes live.
            </p>
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 bg-secondary border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none transition-colors"
              />
              <button className="bg-primary text-primary-foreground px-6 py-3 font-display text-lg tracking-wider uppercase hover:shadow-glow-blue transition-all">
                Notify Me
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
      </div>
    </PageTransition>
  );
};
