import { useState } from "react";
import { AlertCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface FormData {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  services: {
    seo: boolean;
    contentMarketing: boolean;
    localSEO: boolean;
    technicalSEO: boolean;
  };
}

interface ContactFormProps {
  onSuccess: () => void;
}

const ContactForm = ({ onSuccess }: ContactFormProps) => {
  const { toast } = useToast();
  
  // Form state
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    services: {
      seo: false,
      contentMarketing: false,
      localSEO: false,
      technicalSEO: false
    }
  });
  
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle form input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ""
      }));
    }
  };

  // Handle checkbox changes
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      services: {
        ...prev.services,
        [name]: checked
      }
    }));
  };

  // Form validation
  const validateForm = () => {
    const errors: Record<string, string> = {};
    
    if (!formData.name.trim()) {
      errors.name = "Name is required";
    }
    
    if (!formData.email.trim()) {
      errors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = "Please enter a valid email address";
    }
    
    if (!formData.message.trim()) {
      errors.message = "Message is required";
    }
    
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast({
        title: "Form has errors",
        description: "Please check the form and try again.",
        variant: "destructive"
      });
      return;
    }
    
    setIsSubmitting(true);
    
    // Simulate form submission with timeout
    setTimeout(() => {
      setIsSubmitting(false);
      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you as soon as possible.",
        variant: "default"
      });
      
      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        message: "",
        services: {
          seo: false,
          contentMarketing: false,
          localSEO: false,
          technicalSEO: false
        }
      });
      
      // Call success callback
      onSuccess();
    }, 1500);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-text-gray mb-1">
            Full Name *
          </label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className={formErrors.name ? "border-red-500" : ""}
            placeholder="John Doe"
          />
          {formErrors.name && (
            <p className="text-red-500 text-sm mt-1 flex items-center">
              <AlertCircle className="h-3 w-3 mr-1" />
              {formErrors.name}
            </p>
          )}
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-text-gray mb-1">
            Email Address *
          </label>
          <Input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleInputChange}
            className={formErrors.email ? "border-red-500" : ""}
            placeholder="john@example.com"
          />
          {formErrors.email && (
            <p className="text-red-500 text-sm mt-1 flex items-center">
              <AlertCircle className="h-3 w-3 mr-1" />
              {formErrors.email}
            </p>
          )}
        </div>
        
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-text-gray mb-1">
            Phone Number
          </label>
          <Input
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleInputChange}
            placeholder="+1 (555) 123-4567"
          />
        </div>
        
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-text-gray mb-1">
            Company Name
          </label>
          <Input
            id="company"
            name="company"
            value={formData.company}
            onChange={handleInputChange}
            placeholder="Your Company Ltd."
          />
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-text-gray mb-2">
          Services You're Interested In
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="flex items-center">
            <input
              type="checkbox"
              id="seo"
              name="seo"
              checked={formData.services.seo}
              onChange={handleCheckboxChange}
              className="h-4 w-4 text-green-dark rounded border-gray-300 focus:ring-green-dark"
            />
            <label htmlFor="seo" className="ml-2 text-sm text-text-gray">
              Search Engine Optimization
            </label>
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="contentMarketing"
              name="contentMarketing"
              checked={formData.services.contentMarketing}
              onChange={handleCheckboxChange}
              className="h-4 w-4 text-green-dark rounded border-gray-300 focus:ring-green-dark"
            />
            <label htmlFor="contentMarketing" className="ml-2 text-sm text-text-gray">
              Content Marketing
            </label>
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="localSEO"
              name="localSEO"
              checked={formData.services.localSEO}
              onChange={handleCheckboxChange}
              className="h-4 w-4 text-green-dark rounded border-gray-300 focus:ring-green-dark"
            />
            <label htmlFor="localSEO" className="ml-2 text-sm text-text-gray">
              Local SEO
            </label>
          </div>
          
          <div className="flex items-center">
            <input
              type="checkbox"
              id="technicalSEO"
              name="technicalSEO"
              checked={formData.services.technicalSEO}
              onChange={handleCheckboxChange}
              className="h-4 w-4 text-green-dark rounded border-gray-300 focus:ring-green-dark"
            />
            <label htmlFor="technicalSEO" className="ml-2 text-sm text-text-gray">
              Technical SEO
            </label>
          </div>
        </div>
      </div>
      
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-text-gray mb-1">
          Message *
        </label>
        <Textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleInputChange}
          className={`min-h-[120px] ${formErrors.message ? "border-red-500" : ""}`}
          placeholder="Tell us about your project and what you're looking to achieve..."
        />
        {formErrors.message && (
          <p className="text-red-500 text-sm mt-1 flex items-center">
            <AlertCircle className="h-3 w-3 mr-1" />
            {formErrors.message}
          </p>
        )}
      </div>
      
      <div className="pt-2">
        <Button 
          type="submit" 
          className="w-full md:w-auto bg-green-dark hover:bg-green-base text-white flex items-center justify-center gap-2 px-8 py-3 font-medium"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-2" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Send Message
            </>
          )}
        </Button>
      </div>
    </form>
  );
};

export default ContactForm;