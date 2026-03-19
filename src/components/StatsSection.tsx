import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEffect, useState } from "react";

const stats = [
  { value: 500, suffix: "+", label: "Tracks Produced" },
  { value: 120, suffix: "+", label: "Artists Developed" },
  { value: 8, suffix: "", label: "Years Running" },
  { value: 50, suffix: "M+", label: "Streams & Counting" },
];

const AnimatedCounter = ({ target, suffix, isVisible }: { target: number; suffix: string; isVisible: boolean }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isVisible, target]);

  return (
    <span className="font-display text-5xl sm:text-6xl lg:text-7xl text-gradient font-bold">
      {count}{suffix}
    </span>
  );
};

export const StatsSection = () => {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.3 });

  return (
    <section ref={ref} className="py-20 lg:py-28 border-y border-border relative grain-overlay">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 text-center">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className={`transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              <AnimatedCounter target={stat.value} suffix={stat.suffix} isVisible={isVisible} />
              <p className="font-body text-sm uppercase tracking-widest text-foreground/50 mt-3">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
