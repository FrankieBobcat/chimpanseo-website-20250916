import { cn } from "@/lib/utils";

interface ProcessStepProps {
  step: number;
  title: string;
  description: string;
  isLast?: boolean;
}

const ProcessStep = ({ step, title, description, isLast = false }: ProcessStepProps) => (
  <div className="relative flex items-start group">
    {/* Step number in circle */}
    <div className="flex-shrink-0 z-10">
      <div className={cn(
        "w-10 h-10 rounded-full flex items-center justify-center font-bold",
        "bg-green-base text-text-black shadow-md border-2 border-transparent",
        "group-hover:bg-white group-hover:border-green-dark group-hover:shadow-lg transition-all duration-300"
      )}>
        {step}
      </div>
    </div>
    
    {/* Connecting line */}
    {!isLast && (
      <div className="absolute left-5 top-10 bottom-0 w-0.5 bg-green-light -z-10"></div>
    )}
    
    {/* Content */}
    <div className="ml-6 pb-8">
      <h3 className="text-xl font-bold text-text-black mb-2">{title}</h3>
      <p className="text-text-gray">{description}</p>
    </div>
  </div>
);

const ProcessSection = () => {
  const steps = [
    {
      title: "SEO Audit & Analysis",
      description: "We begin with a comprehensive analysis of your website's current SEO performance, identifying strengths, weaknesses, and opportunities."
    },
    {
      title: "Strategy Development",
      description: "Based on our findings, we create a tailored SEO strategy that aligns with your business goals and target audience needs."
    },
    {
      title: "On-Page & Technical Optimization",
      description: "We implement on-page SEO improvements and technical fixes to ensure your website is fully optimized for search engines."
    },
    {
      title: "Content Creation & Link Building",
      description: "Our team creates high-quality content and builds authoritative backlinks to boost your site's authority and relevance."
    },
    {
      title: "Monitoring & Refinement",
      description: "We continuously track your rankings and performance, making data-driven adjustments to maximize your results over time."
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-green-base">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text-black">Our Proven Process</h2>
          <p className="text-lg text-text-gray">
            How we help your business climb to the top of search results
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          {steps.map((step, index) => (
            <ProcessStep 
              key={index}
              step={index + 1}
              title={step.title}
              description={step.description}
              isLast={index === steps.length - 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;