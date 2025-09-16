import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

interface Testimonial {
  quote: string;
  author: string;
  position: string;
  company: string;
}

const TestimonialsSection = () => {
  const testimonials: Testimonial[] = [
    {
      quote: "ChimpanSEO transformed our online presence completely. Our organic traffic has increased by 230% in just six months, and our conversion rates have doubled.",
      author: "Sarah Johnson",
      position: "Marketing Director",
      company: "TechVision Inc."
    },
    {
      quote: "Their data-driven approach to SEO made all the difference. We're now ranking on the first page for all our key terms, and our business is booming as a result.",
      author: "Michael Chen",
      position: "CEO",
      company: "GrowthPoint Solutions"
    },
    {
      quote: "The team at ChimpanSEO are true professionals. They not only improved our rankings but educated us on best practices so we could maintain our momentum.",
      author: "Emily Rodriguez",
      position: "E-commerce Manager",
      company: "Urban Styles"
    }
  ];
  
  const [activeIndex, setActiveIndex] = useState(0);
  
  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };
  
  const handleNext = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="py-16 md:py-24 bg-green-light">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text-black">What Our Clients Say</h2>
          <p className="text-lg text-text-gray">
            Don't just take our word for it - see what our clients have to say about our SEO services
          </p>
        </div>
        
        <div className="relative max-w-4xl mx-auto">
          <Card className="border-none shadow-xl bg-white">
            <CardContent className="p-8 md:p-10">
              <Quote className="w-12 h-12 text-green-dark opacity-80 mb-6" />
              
              <div className="min-h-[160px] md:min-h-[120px]">
                <p className="text-lg md:text-xl text-text-gray italic mb-8">
                  "{testimonials[activeIndex].quote}"
                </p>
              </div>
              
              <div className="flex flex-col items-center">
                <p className="font-bold text-text-black">{testimonials[activeIndex].author}</p>
                <p className="text-text-gray">{testimonials[activeIndex].position}, {testimonials[activeIndex].company}</p>
              </div>
            </CardContent>
          </Card>
          
          {/* Navigation buttons */}
          <div className="flex justify-center mt-8 space-x-4">
            <Button 
              variant="outline" 
              size="icon" 
              onClick={handlePrev}
              className="rounded-full h-10 w-10 border-green-dark bg-white text-text-black hover:bg-green-lightest"
            >
              <ChevronLeft className="h-4 w-4" />
              <span className="sr-only">Previous testimonial</span>
            </Button>
            
            {testimonials.map((_, index) => (
              <Button
                key={index}
                variant="ghost"
                size="icon"
                onClick={() => setActiveIndex(index)}
                className={`h-3 w-3 rounded-full p-0 ${
                  index === activeIndex 
                    ? 'bg-green-dark' 
                    : 'bg-green-lightest hover:bg-green-base'
                }`}
              >
                <span className="sr-only">Testimonial {index + 1}</span>
              </Button>
            ))}
            
            <Button 
              variant="outline" 
              size="icon" 
              onClick={handleNext}
              className="rounded-full h-10 w-10 border-green-dark bg-white text-text-black hover:bg-green-lightest"
            >
              <ChevronRight className="h-4 w-4" />
              <span className="sr-only">Next testimonial</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;