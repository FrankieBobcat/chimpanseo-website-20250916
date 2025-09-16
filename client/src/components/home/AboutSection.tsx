import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { CheckCircle2 } from "lucide-react";

const AboutSection = () => {
  const benefits = [
    "Increase your organic visibility in search results",
    "Drive targeted traffic to your website",
    "Improve user experience and engagement metrics",
    "Boost conversions and grow your business",
    "Stay ahead of competitors with data-driven strategies"
  ];

  return (
    <section className="py-16 md:py-24 bg-green-lightest">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left column - content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-text-black">
              Why Choose ChimpanSEO For Your Business?
            </h2>
            <p className="text-lg text-text-gray mb-8">
              At ChimpanSEO, we combine technical expertise with strategic thinking to deliver SEO solutions 
              that drive measurable results. Our data-driven approach ensures that your business achieves 
              sustainable growth through search engine optimization.
            </p>
            
            <div className="space-y-4 mb-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle2 className="h-6 w-6 text-green-dark mr-3 flex-shrink-0" />
                  <p className="text-text-gray">{benefit}</p>
                </div>
              ))}
            </div>
            
            <Button asChild className="bg-green-dark hover:bg-white text-text-black hover:text-text-black font-bold px-8 py-6 rounded-lg transition-all duration-300 border-2 border-transparent hover:border-green-dark">
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>
          
          {/* Right column - image or statistics */}
          <div className="relative bg-green-light rounded-xl p-8 md:p-10 shadow-lg">
            <div className="space-y-8">
              <div className="bg-white p-6 rounded-lg shadow">
                <h4 className="font-bold text-text-black mb-1">+145%</h4>
                <p className="text-sm text-text-gray">Average traffic increase</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow">
                <h4 className="font-bold text-text-black mb-1">+89%</h4>
                <p className="text-sm text-text-gray">Higher organic rankings</p>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow">
                <h4 className="font-bold text-text-black mb-1">+93%</h4>
                <p className="text-sm text-text-gray">Conversion rate improvement</p>
              </div>
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-green-base rounded-full opacity-20"></div>
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-green-dark rounded-full opacity-20"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;