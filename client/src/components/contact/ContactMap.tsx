import { MapPin } from "lucide-react";

const ContactMap = () => {
  return (
    <section className="h-96 bg-neutral-lightGray relative">
      <div className="absolute inset-0 flex items-center justify-center bg-green-lightest">
        <div className="text-center">
          <MapPin className="h-16 w-16 text-green-dark mx-auto mb-4 opacity-50" />
          <p className="text-lg font-medium text-text-black">Map Placeholder</p>
          <p className="text-text-gray">123 Marketing St, Business District, NY 10001</p>
          <p className="mt-4 text-sm text-text-gray">
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-green-dark hover:text-green-base underline transition-colors duration-300"
            >
              View on Google Maps
            </a>
          </p>
        </div>
      </div>
      
      {/* SVG Overlay with stylized map elements */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" aria-hidden="true">
        <svg width="100%" height="100%" viewBox="0 0 800 400" xmlns="http://www.w3.org/2000/svg">
          {/* Grid lines */}
          <g stroke="#7dbe00" strokeWidth="1">
            <line x1="0" y1="0" x2="800" y2="0" />
            <line x1="0" y1="100" x2="800" y2="100" />
            <line x1="0" y1="200" x2="800" y2="200" />
            <line x1="0" y1="300" x2="800" y2="300" />
            <line x1="0" y1="400" x2="800" y2="400" />
            
            <line x1="0" y1="0" x2="0" y2="400" />
            <line x1="200" y1="0" x2="200" y2="400" />
            <line x1="400" y1="0" x2="400" y2="400" />
            <line x1="600" y1="0" x2="600" y2="400" />
            <line x1="800" y1="0" x2="800" y2="400" />
          </g>
          
          {/* Roads */}
          <path d="M0,160 L800,160" stroke="#7dbe00" strokeWidth="8" fill="none" />
          <path d="M0,240 L800,240" stroke="#7dbe00" strokeWidth="8" fill="none" />
          <path d="M400,0 L400,400" stroke="#7dbe00" strokeWidth="10" fill="none" />
          
          {/* Location pin */}
          <circle cx="400" cy="200" r="20" fill="#7dbe00" />
          <circle cx="400" cy="200" r="10" fill="#ffffff" />
          
          {/* Stylized buildings */}
          <rect x="330" y="120" width="40" height="40" fill="#7dbe00" />
          <rect x="430" y="120" width="40" height="40" fill="#7dbe00" />
          <rect x="330" y="240" width="40" height="40" fill="#7dbe00" />
          <rect x="430" y="240" width="40" height="40" fill="#7dbe00" />
          
          {/* Decorative elements */}
          <circle cx="200" cy="100" r="8" fill="#7dbe00" />
          <circle cx="600" cy="300" r="8" fill="#7dbe00" />
          <circle cx="700" cy="150" r="8" fill="#7dbe00" />
          <circle cx="100" cy="250" r="8" fill="#7dbe00" />
        </svg>
      </div>
    </section>
  );
};

export default ContactMap;