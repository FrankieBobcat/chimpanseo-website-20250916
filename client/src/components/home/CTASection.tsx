import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="py-16 md:py-24 bg-vibrant-green text-text-black relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <path 
            d="M0,100 C150,200 350,0 500,100 C650,200 850,0 1000,100 L1000,1000 L0,1000 Z" 
            fill="white"
          />
        </svg>
      </div>
      <div className="absolute right-0 top-0 w-64 h-64 rounded-full bg-vibrant-light opacity-50 blur-3xl -mr-20 -mt-20"></div>
      <div className="absolute left-0 bottom-0 w-80 h-80 rounded-full bg-vibrant-lighter opacity-40 blur-3xl -ml-20 -mb-20"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center pt-8">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-text-black">
            Ready to Climb to the Top of <span className="relative inline-block">
              Search Results
              <span className="absolute -bottom-2 left-0 right-0 h-2 bg-vibrant-lighter opacity-70 rounded-full"></span>
            </span>?
          </h2>
          
          <p className="text-lg md:text-xl mb-10 max-w-2xl mx-auto text-text-black/80">
            Join hundreds of businesses that have transformed their online presence with our proven SEO strategies. Get a free consultation today.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button className="bg-text-black text-vibrant-lighter hover:bg-text-black/80 px-8 py-6 rounded-full text-lg font-medium shadow-md border-2 border-transparent hover:border-vibrant-lighter transition-all duration-300">
              Get Your Free SEO Audit
            </Button>
            
            <Button variant="outline" className="border-2 border-text-black text-text-black hover:bg-text-black/5 px-8 py-6 rounded-full text-lg font-medium">
              Schedule a Call
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;