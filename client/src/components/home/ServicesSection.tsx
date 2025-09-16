import { Card, CardContent } from "@/components/ui/card";
import { 
  Search, 
  BarChart, 
  Globe, 
  TrendingUp, 
  Settings, 
  Share2 
} from "lucide-react";
import { useEffect } from "react";

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard = ({ icon, title, description }: ServiceCardProps) => (
  <Card className="border border-neutral-gray/20 shadow-sm hover:shadow-md transition-all duration-300 bg-neutral-white hover:bg-neutral-offWhite hover:border-vibrant-green group">
    <CardContent className="p-6">
      <div className="mb-4 bg-green-base group-hover:bg-vibrant-green p-3 rounded-full w-12 h-12 flex items-center justify-center text-neutral-white group-hover:text-text-black transition-colors duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-2 text-text-black group-hover:text-vibrant-green transition-colors duration-300">{title}</h3>
      <p className="text-text-gray">{description}</p>
    </CardContent>
  </Card>
);

const ServicesSection = () => {
  const services = [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Keyword Research",
      description: "Discover high-value keywords that your target audience is actively searching for."
    },
    {
      icon: <BarChart className="w-6 h-6" />,
      title: "SEO Audit",
      description: "Comprehensive analysis of your website to identify improvement opportunities."
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "On-Page SEO",
      description: "Optimize your content, meta tags, and structure to rank higher in search results."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Rank Tracking",
      description: "Monitor your position for target keywords and track your progress over time."
    },
    {
      icon: <Settings className="w-6 h-6" />,
      title: "Technical SEO",
      description: "Improve site speed, mobile-friendliness, and fix technical issues affecting SEO."
    },
    {
      icon: <Share2 className="w-6 h-6" />,
      title: "Link Building",
      description: "Gain quality backlinks to boost your domain authority and search rankings."
    }
  ];

  // Add JSON-LD schema for services
  useEffect(() => {
    // Create Service schema for each service
    const servicesSchema = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": services.map((service, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Service",
          "name": service.title,
          "description": service.description,
          "provider": {
            "@type": "Organization",
            "name": "ChimpanSEO",
            "url": "https://chimpanseo.com"
          }
        }
      }))
    };

    // Create and append the script element to head
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(servicesSchema);
    script.id = 'services-schema';
    
    // Remove existing schema if present
    const existingScript = document.getElementById('services-schema');
    if (existingScript) {
      existingScript.remove();
    }
    
    document.head.appendChild(script);
    
    // Cleanup on component unmount
    return () => {
      const scriptToRemove = document.getElementById('services-schema');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [services]);

  return (
    <section className="py-16 md:py-24 bg-neutral-offWhite">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-text-black">Our <span className="text-vibrant-green">SEO</span> Services</h2>
          <p className="text-lg text-text-gray">
            We offer a full range of SEO services to help your business grow through organic search traffic
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <ServiceCard 
              key={index}
              icon={service.icon}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;