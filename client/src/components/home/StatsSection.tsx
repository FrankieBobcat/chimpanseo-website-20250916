import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface StatItemProps {
  value: number;
  suffix: string;
  label: string;
  duration?: number;
}

const StatItem = ({ value, suffix, label, duration = 2000 }: StatItemProps) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );
    
    if (ref.current) {
      observer.observe(ref.current);
    }
    
    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [value]);
  
  useEffect(() => {
    // Skip animation if not visible yet
    if (!isVisible) return;
    
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * value));
      
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    
    window.requestAnimationFrame(step);
  }, [isVisible, value, duration]);

  return (
    <div ref={ref} className="text-center">
      <div 
        className="text-3xl md:text-5xl font-bold text-green-dark mb-2"
        aria-live="polite"
        aria-atomic="true"
      >
        <span aria-hidden="true">{count}{suffix}</span>
        {/* This hidden text will be read by screen readers without animation */}
        <span className="sr-only">{value}{suffix}</span>
      </div>
      <p className="text-text-gray">{label}</p>
    </div>
  );
};

const StatsSection = () => {
  const stats = [
    { value: 500, suffix: "+", label: "Clients Worldwide" },
    { value: 3800, suffix: "%", label: "Average ROI" },
    { value: 12, suffix: "M+", label: "Keywords Tracked" },
    { value: 98, suffix: "%", label: "Client Retention" }
  ];

  return (
    <section className={cn(
      "py-16 md:py-24",
      "bg-gradient-to-b from-green-lightest to-white"
    )}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;