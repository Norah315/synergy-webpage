import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface FeatureSectionProps {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  imagePosition: 'left' | 'right';
  onLearnMoreClick: (title: string) => void;
}

const FeatureSection: React.FC<FeatureSectionProps> = ({
  id,
  title,
  description,
  imageUrl,
  imagePosition,
  onLearnMoreClick,
}) => {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  const textOrder = imagePosition === 'right' ? 'md:order-1' : 'md:order-2';
  const imageOrder = imagePosition === 'right' ? 'md:order-2' : 'md:order-1';
  
  const textAnimation = isVisible ? 'opacity-100 translate-x-0' : `opacity-0 ${imagePosition === 'right' ? '-translate-x-10' : 'translate-x-10'}`;
  const imageAnimation = isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90';

  const handleLinkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    onLearnMoreClick(title);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id={id} ref={ref} className="py-20 lg:py-32 overflow-hidden bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Text Content */}
          <div className={`space-y-4 ${textOrder} transition-all duration-1000 ease-out ${textAnimation}`}>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-blue-600">
              {title}
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              {description}
            </p>
            <a 
              href="#contact" 
              onClick={handleLinkClick}
              className="inline-flex items-center text-sky-500 font-semibold hover:text-sky-600 transition-colors cursor-pointer"
            >
              Learn More
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>

          {/* Image Content */}
          <div className={`${imageOrder} transition-all duration-1000 ease-out delay-200 ${imageAnimation}`}>
            <div className="relative p-2 rounded-xl bg-white shadow-xl shadow-sky-900/10">
              <img
                src={imageUrl}
                alt={title}
                className="w-full h-auto rounded-lg"
              />
              <div className="absolute -inset-1 rounded-xl border border-slate-200/50"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;