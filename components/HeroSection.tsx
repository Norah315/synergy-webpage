import React from 'react';

const HeroSection: React.FC = () => {
  const handleScrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative pt-28 sm:pt-32 pb-20 lg:pt-48 lg:pb-28 text-center min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 bg-grid-pattern [mask-image:linear-gradient(to_bottom,white_5%,transparent_100%)]"></div>
      <div className="absolute top-0 left-0 h-1/3 w-1/3 bg-sky-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 h-1/3 w-1/3 bg-blue-500/10 blur-[120px] rounded-full"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600 animate-fade-in-down">
          Build the Future, <br />
          <span className="bg-clip-text bg-gradient-to-r from-sky-500 to-blue-500">
            Faster Than Ever.
          </span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-slate-600 animate-fade-in-up animation-delay-300">
          Synergy is the ultimate platform for modern development teams, combining powerful tools, seamless collaboration, and intelligent automation to supercharge your workflow.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-600">
          <a
            href="#contact"
            onClick={handleScrollToContact}
            className="w-full sm:w-auto px-8 py-3 bg-sky-500 text-white font-semibold rounded-lg shadow-lg hover:bg-sky-600 transform hover:scale-105 transition-all duration-300"
          >
            Start Building
          </a>
          <a
            href="#contact"
            onClick={handleScrollToContact}
            className="w-full sm:w-auto px-8 py-3 bg-white border border-slate-300 text-slate-800 font-semibold rounded-lg shadow-lg hover:bg-slate-100 transform hover:scale-105 transition-all duration-300"
          >
            Request a Demo
          </a>
        </div>
      </div>
      <style>{`
        @keyframes fade-in-down {
          0% { opacity: 0; transform: translateY(-20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-up {
          0% { opacity: 0; transform: translateY(20px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fade-in-down 0.8s ease-out forwards;
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        .animation-delay-300 { animation-delay: 300ms; }
        .animation-delay-600 { animation-delay: 600ms; }
        .bg-grid-pattern {
          background-image: linear-gradient(to right, rgba(100, 116, 139, 0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(100, 116, 139, 0.1) 1px, transparent 1px);
          background-size: 40px 40px;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;