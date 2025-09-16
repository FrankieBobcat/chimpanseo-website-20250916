import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';

const CookieBanner = () => {
  const [showBanner, setShowBanner] = useState(false);
  
  // Check if the user has already accepted cookies
  useEffect(() => {
    const hasAccepted = localStorage.getItem('cookie-consent');
    if (!hasAccepted) {
      setShowBanner(true);
    }
  }, []);
  
  const handleAccept = () => {
    localStorage.setItem('cookie-consent', 'true');
    setShowBanner(false);
  };
  
  const handleDecline = () => {
    localStorage.setItem('cookie-consent', 'false');
    setShowBanner(false);
  };
  
  if (!showBanner) return null;
  
  return (
    <div 
      className="fixed bottom-0 left-0 right-0 bg-text-black text-white p-4 z-50 shadow-lg animate-slide-up"
      role="alertdialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-description"
    >
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex-1 pr-4">
            <h2 id="cookie-title" className="text-lg font-bold mb-2">Cookie Policy</h2>
            <p id="cookie-description" className="text-sm text-neutral-lightGray">
              This website uses cookies to ensure you get the best experience on our website. 
              By continuing to browse the site, you agree to our use of cookies.
              <Link 
                href="/privacy-policy" 
                className="text-green-light hover:text-green-lightest underline ml-1 focus:outline-none focus:ring-2 focus:ring-green-light focus:ring-offset-1 focus:ring-offset-text-black rounded"
              >
                Learn more
              </Link>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button 
              variant="outline" 
              onClick={handleDecline}
              className="border-green-light text-green-light hover:bg-green-dark/10 focus:ring-2 focus:ring-green-light focus:ring-offset-2 focus:ring-offset-text-black"
            >
              Decline
            </Button>
            <Button 
              onClick={handleAccept}
              className="bg-green-base hover:bg-green-dark text-white focus:ring-2 focus:ring-green-light focus:ring-offset-2 focus:ring-offset-text-black"
            >
              Accept All Cookies
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;