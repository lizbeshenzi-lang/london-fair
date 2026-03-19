import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft, Calendar, Clock, Music, Mic, Video } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const sessionTypes = [
  {
    id: "recording",
    icon: Mic,
    title: "Recording Session",
    duration: "2-4 hours",
    description: "Vocal or instrument recording with engineer support",
  },
  {
    id: "production",
    icon: Music,
    title: "Production Session",
    duration: "4-8 hours",
    description: "Full beat creation or arrangement session",
  },
  {
    id: "mixing",
    icon: Clock,
    title: "Mixing & Mastering",
    duration: "Per track",
    description: "Professional mix and master for your tracks",
  },
  {
    id: "video",
    icon: Video,
    title: "Visual Production",
    duration: "Full day",
    description: "Music video or content shoot",
  },
];

const Book = () => {
  const [selectedType, setSelectedType] = useState<string | null>(null);

  return (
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
            <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl text-foreground leading-none mb-6 font-bold">
              BOOK A SESSION<span className="text-primary">.</span>
            </h1>
            <p className="font-body text-xl text-foreground/60 leading-relaxed">
              Reserve your time at Blackfriar Studios. Choose your session type
              and let's create something extraordinary together.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {sessionTypes.map((type) => (
              <button
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                className={`p-8 text-left bg-gradient-card border rounded-sm transition-all duration-300 hover-lift ${
                  selectedType === type.id
                    ? "border-primary shadow-glow-blue"
                    : "border-border hover:border-primary/30"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-14 h-14 rounded-sm flex items-center justify-center transition-colors ${
                      selectedType === type.id
                        ? "bg-primary/20"
                        : "bg-primary/10"
                    }`}
                  >
                    <type.icon className="w-7 h-7 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-2xl text-foreground mb-1 font-semibold">
                      {type.title}
                    </h3>
                    <span className="font-body text-sm text-primary">
                      {type.duration}
                    </span>
                    <p className="font-body text-foreground/60 mt-2">
                      {type.description}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="bg-gradient-card border border-border rounded-sm p-8 lg:p-12 max-w-2xl">
            <div className="flex items-center gap-3 mb-8">
              <Calendar className="w-6 h-6 text-primary" />
              <h2 className="font-display text-2xl text-foreground font-semibold">
                REQUEST A BOOKING
              </h2>
            </div>

            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="font-body text-sm text-foreground/60 block mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    className="w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none transition-colors"
                    placeholder="Jane Smith"
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-foreground/60 block mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none transition-colors"
                    placeholder="020 7123 4567"
                  />
                </div>
              </div>

              <div>
                <label className="font-body text-sm text-foreground/60 block mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  className="w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none transition-colors"
                  placeholder="jane@example.com"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="font-body text-sm text-foreground/60 block mb-2">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    className="w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-foreground focus:border-primary focus:outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-foreground/60 block mb-2">
                    Preferred Time
                  </label>
                  <select className="w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-foreground focus:border-primary focus:outline-none transition-colors">
                    <option value="">Select time</option>
                    <option value="morning">Morning (9am - 12pm)</option>
                    <option value="afternoon">Afternoon (12pm - 5pm)</option>
                    <option value="evening">Evening (5pm - 10pm)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-body text-sm text-foreground/60 block mb-2">
                  Project Details
                </label>
                <textarea
                  rows={4}
                  className="w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Tell us about your project, goals, and any specific requirements..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-4 font-display text-xl tracking-wider uppercase hover:shadow-glow-blue transition-all"
              >
                Request Booking
              </button>

              <p className="font-body text-sm text-foreground/40 text-center">
                We'll get back to you within 24 hours to confirm your session.
              </p>
            </form>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Book;
