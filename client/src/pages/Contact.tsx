import { Helmet } from "react-helmet";
import { useRef, useEffect, useState } from "react";
import { useLocation } from "wouter";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import ContactFAQ from "@/components/contact/ContactFAQ";
import ContactMap from "@/components/contact/ContactMap";

const Contact = () => {
  const contactTopRef = useRef<HTMLDivElement>(null);
  const [location] = useLocation();
  const [submitted, setSubmitted] = useState(false);

  // Scroll to top when navigating to this page
  useEffect(() => {
    if (location === "/contact" || location.includes("#contact-top")) {
      contactTopRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [location]);

  // Handle successful form submission
  const handleFormSuccess = () => {
    setSubmitted(true);
  };

  return (
    <>
      <Helmet>
        <title>Contact ChimpanSEO - Get in Touch With Our SEO Experts</title>
        <meta name="description" content="Contact ChimpanSEO for professional SEO services. Reach out to our team of experts for a consultation or to learn more about how we can help your business grow." />
        <meta name="keywords" content="contact ChimpanSEO, SEO consultation, SEO services contact, SEO experts" />
        <link rel="canonical" href="https://chimpanseo.com/contact" />
      </Helmet>

      {/* Hero section */}
      <section 
        id="contact-top" 
        ref={contactTopRef} 
        className="relative pt-20 pb-24 md:pt-24 md:pb-32 bg-gradient-to-b from-green-lightest to-white overflow-hidden"
      >
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-text-black leading-tight">
              Get in Touch
            </h1>
            <p className="text-lg md:text-xl text-text-gray leading-relaxed mb-8">
              Have questions about our services or ready to start your SEO journey? 
              Reach out to our team and we'll get back to you promptly.
            </p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-full h-full" aria-hidden="true">
          <svg width="100%" height="100%" viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <path 
              d="M0,100 C200,50 400,150 1000,100 L1000,1000 L0,1000 Z" 
              fill="var(--color-vibrant-green-lighter)"
              opacity="0.2"
            />
          </svg>
        </div>
      </section>

      {/* Contact information section */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <ContactInfo />
        </div>
      </section>

      {/* Contact form section */}
      <section className="py-12 md:py-16 bg-neutral-lighterGray">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3">
              {/* Left column - image/info */}
              <div className="bg-green-dark text-white p-8 md:p-10">
                <h2 className="text-2xl font-bold mb-6">How Can We Help?</h2>
                <p className="mb-8 opacity-90">
                  Fill out the form and one of our SEO experts will get back to you within 24 hours.
                </p>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-3 flex-shrink-0 text-vibrant-lighter" />
                    <p className="text-sm opacity-90">Free initial consultation</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-3 flex-shrink-0 text-vibrant-lighter" />
                    <p className="text-sm opacity-90">Tailored strategy for your business</p>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="h-5 w-5 mr-3 flex-shrink-0 text-vibrant-lighter" />
                    <p className="text-sm opacity-90">Transparent pricing with no hidden fees</p>
                  </div>
                </div>
                
                <div className="relative">
                  <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-white rounded-full opacity-10"></div>
                  <div className="absolute -top-36 -left-12 w-24 h-24 bg-white rounded-full opacity-10"></div>
                </div>
              </div>
              
              {/* Right column - form */}
              <div className="p-8 md:p-10 col-span-2">
                <h2 className="text-2xl font-bold mb-6 text-text-black">Send Us a Message</h2>
                
                {submitted ? (
                  <div className="flex flex-col items-center justify-center py-8">
                    <div className="bg-green-lightest p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                      <CheckCircle className="h-8 w-8 text-green-dark" />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-text-black">Message Sent!</h3>
                    <p className="text-text-gray text-center mb-6">
                      Thank you for reaching out. We'll get back to you as soon as possible.
                    </p>
                    <Button 
                      onClick={() => setSubmitted(false)}
                      className="bg-green-dark hover:bg-green-base text-white font-medium"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <ContactForm onSuccess={handleFormSuccess} />
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ section */}
      <ContactFAQ />

      {/* Map section */}
      <ContactMap />
    </>
  );
};

export default Contact;