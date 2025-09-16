import HeroSection from "@/components/home/HeroSection";
import ServicesSection from "@/components/home/ServicesSection";
import AboutSection from "@/components/home/AboutSection";
import ProcessSection from "@/components/home/ProcessSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import StatsSection from "@/components/home/StatsSection";
import CTASection from "@/components/home/CTASection";
import { Helmet } from "react-helmet";
import { useRef, useEffect } from "react";
import { useLocation } from "wouter";

const Home = () => {
  const heroSectionRef = useRef<HTMLDivElement>(null);
  const [location] = useLocation();

  // Scroll to top when hash is #home-top
  useEffect(() => {
    if (location === "/" || location.includes("#home-top")) {
      heroSectionRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  return (
    <>
      <Helmet>
        <title>ChimpanSEO - Expert SEO Services to Boost Your Online Presence</title>
        <meta name="description" content="ChimpanSEO helps businesses improve search engine rankings, increase organic traffic, and maximize conversions with tailored SEO strategies." />
        <meta name="keywords" content="SEO services, search engine optimization, organic traffic, SEO strategy, keyword ranking, search visibility" />
        <link rel="canonical" href="https://chimpanseo.com" />
      </Helmet>
      
      <div className="min-h-screen flex flex-col font-['Inter',sans-serif]">
        <HeroSection ref={heroSectionRef} />
        <div className="flex-grow">
          <ServicesSection />
          <StatsSection />
          <AboutSection />
          <ProcessSection />
          <TestimonialsSection />
          <CTASection />
        </div>
      </div>
    </>
  );
};

export default Home;
