import { useState, useEffect } from "react";
import { Link } from "wouter";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add scroll listener to change header appearance on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Class for transitions
  const transitionClass = "transition duration-300";

  return (
    <header 
      className={`bg-white border-b border-neutral-lightGray text-text-black sticky top-0 z-50 ${scrolled ? 'shadow-md' : ''} ${transitionClass}`}
      role="banner"
    >
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        
        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex space-x-8" role="menubar">
            <li role="none"><Link href="/#home-top" className={`font-bold text-lg text-text-gray hover:text-green-dark hover:bg-neutral-lighterGray px-4 py-3 rounded-lg ${transitionClass} focus:outline-2 focus:outline-offset-2 focus:outline-green-dark`} role="menuitem">Home</Link></li>
            <li role="none"><Link href="/about" className={`font-bold text-lg text-text-gray hover:text-green-dark hover:bg-neutral-lighterGray px-4 py-3 rounded-lg ${transitionClass} focus:outline-2 focus:outline-offset-2 focus:outline-green-dark`} role="menuitem">About</Link></li>
            <li role="none"><Link href="/services" className={`font-bold text-lg text-text-gray hover:text-green-dark hover:bg-neutral-lighterGray px-4 py-3 rounded-lg ${transitionClass} focus:outline-2 focus:outline-offset-2 focus:outline-green-dark`} role="menuitem">Services</Link></li>
            <li role="none"><Link href="/blog#blog-top" className={`font-bold text-lg text-text-gray hover:text-green-dark hover:bg-neutral-lighterGray px-4 py-3 rounded-lg ${transitionClass} focus:outline-2 focus:outline-offset-2 focus:outline-green-dark`} role="menuitem">Blog</Link></li>
            <li role="none"><Link href="/contact" className={`font-bold text-lg text-text-gray hover:text-green-dark hover:bg-neutral-lighterGray px-4 py-3 rounded-lg ${transitionClass} focus:outline-2 focus:outline-offset-2 focus:outline-green-dark`} role="menuitem">Contact</Link></li>
          </ul>
        </nav>
        
        <button 
          className="md:hidden focus:outline-none text-green-dark focus:ring-2 focus:ring-green-dark focus:ring-offset-2 p-2 rounded-lg" 
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
          </svg>
        </button>
      </div>
      
      {/* Mobile menu */}
      <div 
        id="mobile-menu" 
        className={`md:hidden bg-neutral-offWhite pb-4 px-4 shadow-inner ${mobileMenuOpen ? 'block' : 'hidden'} transition-all duration-200 ease-in-out`}
        role="menu"
        aria-labelledby="mobile-menu-button"
      >
        <ul className="flex flex-col space-y-4">
          <li role="none"><Link href="/#home-top" className={`block font-bold text-lg text-text-gray hover:text-green-dark hover:bg-neutral-lighterGray p-3 rounded-lg ${transitionClass} focus:outline-2 focus:outline-offset-2 focus:outline-green-dark`} role="menuitem">Home</Link></li>
          <li role="none"><Link href="/about" className={`block font-bold text-lg text-text-gray hover:text-green-dark hover:bg-neutral-lighterGray p-3 rounded-lg ${transitionClass} focus:outline-2 focus:outline-offset-2 focus:outline-green-dark`} role="menuitem">About</Link></li>
          <li role="none"><Link href="/services" className={`block font-bold text-lg text-text-gray hover:text-green-dark hover:bg-neutral-lighterGray p-3 rounded-lg ${transitionClass} focus:outline-2 focus:outline-offset-2 focus:outline-green-dark`} role="menuitem">Services</Link></li>
          <li role="none"><Link href="/blog#blog-top" className={`block font-bold text-lg text-text-gray hover:text-green-dark hover:bg-neutral-lighterGray p-3 rounded-lg ${transitionClass} focus:outline-2 focus:outline-offset-2 focus:outline-green-dark`} role="menuitem">Blog</Link></li>
          <li role="none"><Link href="/contact" className={`block font-bold text-lg text-text-gray hover:text-green-dark hover:bg-neutral-lighterGray p-3 rounded-lg ${transitionClass} focus:outline-2 focus:outline-offset-2 focus:outline-green-dark`} role="menuitem">Contact</Link></li>
        </ul>
      </div>
    </header>
  );
};

export default Header;
