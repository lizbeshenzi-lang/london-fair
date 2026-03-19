import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ArrowLeft, Phone, Mail, MapPin, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const Contact = () => {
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

          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-8xl text-foreground leading-none mb-6 font-bold">
                LET'S TALK<span className="text-primary">.</span>
              </h1>
              <p className="font-body text-xl text-foreground/60 leading-relaxed mb-12">
                Ready to start your next project? Have questions about our
                services? Get in touch — we're here to bring your vision to
                life.
              </p>

              <div className="space-y-8">
                <a
                  href="tel:+442071234567"
                  className="flex items-center gap-4 group"
                >
                  <span className="w-14 h-14 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                    <Phone className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
                  </span>
                  <div>
                    <span className="font-body text-sm text-foreground/40 block">
                      Phone
                    </span>
                    <span className="font-body text-lg text-foreground group-hover:text-primary transition-colors">
                      020 7123 4567
                    </span>
                  </div>
                </a>

                <a
                  href="mailto:hello@blackfriarstudios.co.uk"
                  className="flex items-center gap-4 group"
                >
                  <span className="w-14 h-14 rounded-full border border-border flex items-center justify-center group-hover:border-primary group-hover:bg-primary/10 transition-all">
                    <Mail className="w-5 h-5 text-foreground group-hover:text-primary transition-colors" />
                  </span>
                  <div>
                    <span className="font-body text-sm text-foreground/40 block">
                      Email
                    </span>
                    <span className="font-body text-lg text-foreground group-hover:text-primary transition-colors">
                      hello@blackfriarstudios.co.uk
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <span className="w-14 h-14 rounded-full border border-border flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-foreground" />
                  </span>
                  <div>
                    <span className="font-body text-sm text-foreground/40 block">
                      Location
                    </span>
                    <span className="font-body text-lg text-foreground">
                      Shoreditch, London, E1
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex gap-4">
                {[
                  { icon: Instagram, href: "https://instagram.com/blackfriarstudios" },
                  { icon: Twitter, href: "https://twitter.com/blackfriarstdio" },
                  { icon: Youtube, href: "https://youtube.com/blackfriarstudios" },
                ].map((social, i) => (
                  <a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-all"
                  >
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            <div className="bg-gradient-card border border-border rounded-sm p-8 lg:p-12">
              <h2 className="font-display text-2xl text-foreground mb-8 font-semibold">
                SEND A MESSAGE
              </h2>
              <form className="space-y-6">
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
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none transition-colors"
                    placeholder="jane@example.com"
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-foreground/60 block mb-2">
                    Subject
                  </label>
                  <select className="w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-foreground focus:border-primary focus:outline-none transition-colors">
                    <option value="">Select a topic</option>
                    <option value="production">Music Production</option>
                    <option value="recording">Recording Session</option>
                    <option value="mixing">Mixing & Mastering</option>
                    <option value="visuals">Visual Production</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="font-body text-sm text-foreground/60 block mb-2">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    className="w-full bg-secondary border border-border rounded-sm px-4 py-3 font-body text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-4 font-display text-xl tracking-wider uppercase hover:shadow-glow-blue transition-all"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
