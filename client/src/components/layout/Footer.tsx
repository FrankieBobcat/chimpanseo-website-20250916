import { Link } from "wouter";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  // Class for transitions
  const transitionClass = "transition-colors duration-300";
  
  return (
    <footer className="bg-text-black text-white pt-16 pb-8" role="contentinfo">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Column 1 - About */}
          <div>
            <div className="flex items-center mb-4">
              <span className="text-xl font-bold text-green-base">ChimpanSEO</span>
            </div>
            <p className="text-neutral-lightGray mb-6">
              Helping businesses climb to the top of search results with strategic SEO solutions.
            </p>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className={`text-neutral-lightGray hover:text-green-light ${transitionClass} p-2 rounded-full hover:bg-text-gray/20 focus:outline-none focus:ring-2 focus:ring-green-light`} 
                aria-label="Facebook"
              >
                <Facebook size={20} aria-hidden="true" />
              </a>
              <a 
                href="#" 
                className={`text-neutral-lightGray hover:text-green-light ${transitionClass} p-2 rounded-full hover:bg-text-gray/20 focus:outline-none focus:ring-2 focus:ring-green-light`} 
                aria-label="Twitter"
              >
                <Twitter size={20} aria-hidden="true" />
              </a>
              <a 
                href="#" 
                className={`text-neutral-lightGray hover:text-green-light ${transitionClass} p-2 rounded-full hover:bg-text-gray/20 focus:outline-none focus:ring-2 focus:ring-green-light`} 
                aria-label="Instagram"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>
              <a 
                href="#" 
                className={`text-neutral-lightGray hover:text-green-light ${transitionClass} p-2 rounded-full hover:bg-text-gray/20 focus:outline-none focus:ring-2 focus:ring-green-light`} 
                aria-label="LinkedIn"
              >
                <Linkedin size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
          
          {/* Column 2 - Quick Links */}
          <nav aria-labelledby="footer-navigation">
            <h3 id="footer-navigation" className="text-lg font-bold mb-4 text-green-light">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link 
                  href="/" 
                  className={`text-neutral-lightGray hover:text-green-light ${transitionClass} hover:underline focus:outline-none focus:ring-2 focus:ring-green-light focus:ring-offset-1 focus:ring-offset-text-black rounded px-2 py-1`}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  href="/about" 
                  className={`text-neutral-lightGray hover:text-green-light ${transitionClass} hover:underline focus:outline-none focus:ring-2 focus:ring-green-light focus:ring-offset-1 focus:ring-offset-text-black rounded px-2 py-1`}
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  href="/services" 
                  className={`text-neutral-lightGray hover:text-green-light ${transitionClass} hover:underline focus:outline-none focus:ring-2 focus:ring-green-light focus:ring-offset-1 focus:ring-offset-text-black rounded px-2 py-1`}
                >
                  Services
                </Link>
              </li>
              <li>
                <Link 
                  href="/case-studies" 
                  className={`text-neutral-lightGray hover:text-green-light ${transitionClass} hover:underline focus:outline-none focus:ring-2 focus:ring-green-light focus:ring-offset-1 focus:ring-offset-text-black rounded px-2 py-1`}
                >
                  Case Studies
                </Link>
              </li>
              <li>
                <Link 
                  href="/blog" 
                  className={`text-neutral-lightGray hover:text-green-light ${transitionClass} hover:underline focus:outline-none focus:ring-2 focus:ring-green-light focus:ring-offset-1 focus:ring-offset-text-black rounded px-2 py-1`}
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link 
                  href="/contact" 
                  className={`text-neutral-lightGray hover:text-green-light ${transitionClass} hover:underline focus:outline-none focus:ring-2 focus:ring-green-light focus:ring-offset-1 focus:ring-offset-text-black rounded px-2 py-1`}
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>
          
          {/* Column 3 - Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-green-light" id="contact-info">Contact Us</h3>
            <ul className="space-y-3" aria-labelledby="contact-info">
              <li className="flex items-center">
                <Phone size={18} className="text-green-base mr-3" aria-hidden="true" />
                <a 
                  href="tel:+11234567890" 
                  className={`text-neutral-lightGray hover:text-green-light ${transitionClass} hover:underline focus:outline-none focus:ring-2 focus:ring-green-light focus:ring-offset-1 focus:ring-offset-text-black rounded px-2`}
                >
                  (123) 456-7890
                </a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="text-green-base mr-3" aria-hidden="true" />
                <a 
                  href="mailto:info@chimpanseo.com" 
                  className={`text-neutral-lightGray hover:text-green-light ${transitionClass} hover:underline focus:outline-none focus:ring-2 focus:ring-green-light focus:ring-offset-1 focus:ring-offset-text-black rounded px-2`}
                >
                  info@chimpanseo.com
                </a>
              </li>
            </ul>
          </div>
          
          {/* Column 4 - Newsletter */}
          <div>
            <h3 className="text-lg font-bold mb-4 text-green-light" id="newsletter-signup">Newsletter</h3>
            <p className="text-neutral-lightGray mb-4">
              Subscribe to our newsletter for SEO tips and industry updates.
            </p>
            <form 
              onSubmit={(e) => e.preventDefault()} 
              className="flex space-x-2"
              aria-labelledby="newsletter-signup"
            >
              <Input 
                type="email" 
                placeholder="Your email" 
                aria-label="Your email address for newsletter"
                className="bg-text-gray/80 border-text-gray/30 text-white placeholder:text-neutral-lightGray/70 focus:border-green-base"
                required
              />
              <Button 
                type="submit"
                className={`bg-green-base hover:bg-green-dark text-neutral-white focus:ring-2 focus:ring-green-light focus:ring-offset-2 focus:ring-offset-text-black`}
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="pt-8 border-t border-text-gray/20 text-center text-neutral-lightGray/70 text-sm">
          <nav className="mb-4" aria-label="Legal pages">
            <Link 
              href="/privacy-policy" 
              className={`hover:text-green-light ${transitionClass} hover:underline focus:outline-none focus:ring-2 focus:ring-green-light focus:ring-offset-1 focus:ring-offset-text-black rounded px-2 py-1`}
            >
              Privacy Policy
            </Link>
            <span className="mx-2" aria-hidden="true">•</span>
            <Link 
              href="/terms-of-service" 
              className={`hover:text-green-light ${transitionClass} hover:underline focus:outline-none focus:ring-2 focus:ring-green-light focus:ring-offset-1 focus:ring-offset-text-black rounded px-2 py-1`}
            >
              Terms of Service
            </Link>
          </nav>
          <p>© {currentYear} ChimpanSEO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;