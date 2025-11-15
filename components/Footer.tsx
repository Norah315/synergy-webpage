import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const LogoIcon: React.FC = () => (
    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L2 7L12 12L22 7L12 2Z" className="stroke-sky-500" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 17L12 22L22 17" className="stroke-sky-600" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M2 12L12 17L22 12" className="stroke-sky-700" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
);

const footerLinks = {
  Product: [
    { name: 'Features', href: '#feature-1' },
    { name: 'Integrations', href: '#feature-1' }, // Made this link functional
    { name: 'Pricing', href: '#pricing' },
    { name: 'Changelog', href: '#' },
  ],
  Company: [
    { name: 'About', href: '#' },
    { name: 'Blog', href: '#' },
    { name: 'Careers', href: '#' },
    { name: 'Contact', href: '#contact' },
  ],
  Resources: [
    { name: 'Documentation', href: '#' },
    { name: 'API Status', href: '#' },
    { name: 'Support', href: '#' },
    { name: 'Community', href: '#' },
  ],
  Legal: [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
  ],
};

const SocialIcon: React.FC<{ path: string }> = ({ path }) => (
  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
    <path d={path} />
  </svg>
);

const socialLinks = [
    { name: 'Twitter', href: '#', path: 'M22.46,6C21.69,6.35 20.86,6.58 20,6.69C20.88,6.16 21.56,5.32 21.88,4.31C21.05,4.81 20.13,5.16 19.16,5.36C18.37,4.5 17.26,4 16,4C13.65,4 11.73,5.92 11.73,8.29C11.73,8.63 11.77,8.96 11.84,9.27C8.28,9.09 5.11,7.38 3,4.79C2.63,5.42 2.42,6.16 2.42,6.94C2.42,8.43 3.17,9.75 4.33,10.5C3.62,10.5 2.96,10.3 2.38,10C2.38,10 2.38,10 2.38,10.03C2.38,12.11 3.86,13.85 5.82,14.24C5.46,14.34 5.08,14.39 4.69,14.39C4.42,14.39 4.15,14.36 3.89,14.31C4.43,16 6,17.26 7.89,17.29C6.43,18.45 4.58,19.13 2.56,19.13C2.22,19.13 1.88,19.11 1.54,19.07C3.44,20.29 5.7,21 8.12,21C16,21 20.33,14.46 20.33,8.79C20.33,8.6 20.33,8.42 20.32,8.23C21.16,7.63 21.88,6.87 22.46,6Z' },
    { name: 'GitHub', href: '#', path: 'M12,2A10,10 0 0,0 2,12C2,16.42 4.87,20.17 8.84,21.5C9.34,21.58 9.5,21.27 9.5,21C9.5,20.77 9.5,20.14 9.5,19.31C6.73,19.91 6.14,17.97 6.14,17.97C5.68,16.81 5.03,16.5 5.03,16.5C4.12,15.88 5.1,15.9 5.1,15.9C6.1,15.97 6.63,16.93 6.63,16.93C7.5,18.45 8.97,18 9.54,17.76C9.63,17.11 9.89,16.67 10.17,16.42C7.95,16.17 5.62,15.31 5.62,11.5C5.62,10.39 6,9.5 6.65,8.79C6.55,8.54 6.2,7.5 6.75,6.15C6.75,6.15 7.59,5.88 9.5,7.17C10.29,6.95 11.15,6.84 12,6.84C12.85,6.84 13.71,6.95 14.5,7.17C16.41,5.88 17.25,6.15 17.25,6.15C17.8,7.5 17.45,8.54 17.35,8.79C18,9.5 18.38,10.39 18.38,11.5C18.38,15.32 16.04,16.16 13.81,16.41C14.17,16.72 14.5,17.33 14.5,18.26C14.5,19.6 14.5,20.68 14.5,21C14.5,21.27 14.66,21.59 15.17,21.5C19.14,20.16 22,16.42 22,12A10,10 0 0,0 12,2Z' },
];

const FooterLink: React.FC<{ href: string; name: string }> = ({ href, name }) => {
  const isInactive = href === '#';

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = href.substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      targetSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a
      href={href}
      onClick={isInactive ? (e) => e.preventDefault() : handleSmoothScroll}
      className={`text-base transition-colors ${
        isInactive
          ? 'text-slate-400 cursor-not-allowed'
          : 'text-slate-500 hover:text-slate-900 cursor-pointer'
      }`}
    >
      {name}
    </a>
  );
};


const Footer: React.FC = () => {
  const { ref, isVisible } = useScrollAnimation<HTMLElement>();

  return (
    <footer 
      ref={ref} 
      className={`bg-slate-50 border-t border-slate-200 transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="lg:grid lg:grid-cols-3 lg:gap-8">
          <div className="space-y-8 lg:col-span-1">
            <a href="#" className="flex items-center space-x-2">
              <LogoIcon />
              <span className="text-xl font-bold text-slate-900">Synergy</span>
            </a>
            <p className="text-slate-500 text-base">
              Supercharging the next generation of software development.
            </p>
            <div className="flex space-x-6">
              {socialLinks.map((item) => {
                 const isInactive = item.href === '#';
                 return (
                    <a 
                      key={item.name} 
                      href={item.href} 
                      onClick={(e) => { if (isInactive) e.preventDefault(); }} 
                      className={`transition-colors ${isInactive ? 'text-slate-400 cursor-not-allowed' : 'text-slate-500 hover:text-slate-900'}`}
                    >
                      <span className="sr-only">{item.name}</span>
                      <SocialIcon path={item.path} />
                    </a>
                 );
              })}
            </div>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 lg:mt-0 lg:col-span-2">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Product</h3>
                <ul className="mt-4 space-y-4">
                  {footerLinks.Product.map((item) => (
                    <li key={item.name}>
                      <FooterLink href={item.href} name={item.name} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Company</h3>
                <ul className="mt-4 space-y-4">
                  {footerLinks.Company.map((item) => (
                    <li key={item.name}>
                      <FooterLink href={item.href} name={item.name} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Resources</h3>
                <ul className="mt-4 space-y-4">
                  {footerLinks.Resources.map((item) => (
                    <li key={item.name}>
                       <FooterLink href={item.href} name={item.name} />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-12 md:mt-0">
                <h3 className="text-sm font-semibold text-slate-900 tracking-wider uppercase">Legal</h3>
                <ul className="mt-4 space-y-4">
                  {footerLinks.Legal.map((item) => (
                    <li key={item.name}>
                       <FooterLink href={item.href} name={item.name} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-slate-200 pt-8 text-base text-slate-500 text-center">
          <p>&copy; {new Date().getFullYear()} Synergy, Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;