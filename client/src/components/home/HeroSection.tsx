import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

const HeroSection = forwardRef<HTMLDivElement>((props, ref) => {
  return (
    <section id="home-top" ref={ref} className="relative overflow-hidden bg-green-lightest">
      {/* Abstract wave shapes for the background */}
      <div className="absolute top-0 right-0 w-full h-full" aria-hidden="true">
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <title>Decorative wave background</title>
          <desc>Green abstract wave shapes creating a dynamic background</desc>
          <path 
            d="M0,200 C300,100 500,300 1000,200 L1000,1000 L0,1000 Z" 
            fill="var(--color-vibrant-green-lighter)"
            opacity="0.4"
          />
          <path 
            d="M0,400 C300,300 600,500 1000,400 L1000,1000 L0,1000 Z" 
            fill="var(--color-vibrant-green)"
            opacity="0.15"
          />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 pt-16 pb-40 md:pt-24 md:pb-48 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-text-black drop-shadow-sm">
          Drive Traffic & Increase<br />Conversions
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed text-text-gray">
          We help businesses to position themselves in the search engines by applying
          strategic SEO to attract organic traffic, and designing sales funnels to improve
          conversion rates.
        </p>
        <Button 
          className="bg-vibrant-green hover:bg-vibrant-light text-text-black font-bold px-10 py-7 rounded-full text-xl shadow-lg border-2 border-transparent hover:border-vibrant-lighter transition-all duration-300 hover:scale-110 transform"
          aria-label="Get started with ChimpanSEO services"
        >
          Get Started
        </Button>
      </div>
      
      {/* Curved bottom section */}
      <div className="absolute -bottom-1 left-0 right-0" aria-hidden="true">
        <div className="bg-neutral-offWhite h-32 md:h-40 rounded-t-[100%]"></div>
      </div>
    </section>
  );
});

export default HeroSection;
