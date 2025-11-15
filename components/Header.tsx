import React, { useState, useEffect } from 'react';
import { useScrollSpy } from '../hooks/useScrollSpy';

const LogoIcon: React.FC = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" className="stroke-sky-500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" className="stroke-sky-600" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" className="stroke-sky-700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

// Define constants outside the component to prevent re-creation on every render
const navLinks = [
  { name: 'Features', href: '#feature-1' },
  { name: 'Analytics', href: '#feature-2' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Testimonials', href: '#testimonials' },
];

const sectionIds = navLinks.map(link => link.href.substring(1));
const scrollSpyOptions = { rootMargin: '-30% 0px -70% 0px' };

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const activeSection = useScrollSpy(sectionIds, scrollSpyOptions);

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
    // Close mobile menu if open
    if (isMenuOpen) {
      setIsMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/80 backdrop-blur-lg border-b border-slate-200' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <a href="#" className="flex items-center space-x-2">
            <LogoIcon />
            <span className="text-xl font-bold text-slate-900">Synergy</span>
          </a>

          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              const targetId = link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, targetId)}
                  className={`transition-colors duration-200 font-medium cursor-pointer ${
                    isActive ? 'text-sky-500' : 'text-slate-600 hover:text-sky-500'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>
          
          <div className="hidden md:block">
            <a
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, 'contact')}
              className="px-5 py-2.5 bg-sky-500 text-white font-semibold rounded-lg hover:bg-sky-600 transition-colors duration-300"
            >
              Get Started
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d={isMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                ></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          isMenuOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-2 bg-white/95 backdrop-blur-lg">
          {navLinks.map((link) => {
             const isActive = activeSection === link.href.substring(1);
             const targetId = link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`block py-2 font-medium transition-colors duration-200 ${
                  isActive ? 'text-sky-500' : 'text-slate-600 hover:text-sky-500'
                }`}
                onClick={(e) => handleSmoothScroll(e, targetId)}
              >
                {link.name}
              </a>
            )
          })}
           <a
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, 'contact')}
              className="block w-full text-center mt-4 px-5 py-2.5 bg-sky-500 text-white font-semibold rounded-lg hover:bg-sky-600 transition-colors duration-300"
            >
              Get Started
            </a>
        </div>
      </div>
    </header>
  );
};

export default Header;