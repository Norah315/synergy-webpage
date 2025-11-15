import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import FeatureSection from './components/FeatureSection';
import TestimonialsSection from './components/TestimonialsSection';
import Footer from './components/Footer';
import PricingSection from './components/PricingSection';
import ContactSection from './components/ContactSection';

const App: React.FC = () => {
  const [contactMessage, setContactMessage] = useState('');

  const handleLearnMore = (featureTitle: string) => {
    setContactMessage(`I'm interested in learning more about ${featureTitle}.`);
  };

  return (
    <div className="bg-white min-h-screen">
      <Header />
      <main>
        <HeroSection />
        
        <FeatureSection
          id="feature-1"
          title="Seamless Integration"
          description="Connect your entire workflow with just a few clicks. Our platform integrates with over 100+ popular tools to bring your data into one unified space."
          imageUrl="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=800"
          imagePosition="right"
          onLearnMoreClick={handleLearnMore}
        />

        <FeatureSection
          id="feature-2"
          title="Powerful Analytics"
          description="Gain deep insights with our real-time analytics dashboard. Track metrics, understand trends, and make data-driven decisions to propel your business forward."
          imageUrl="https://media.istockphoto.com/id/2151299572/photo/digital-copyright-or-patent-concept-author-rights-and-patented-intellectual-property.jpg?s=612x612&w=0&k=20&c=DBRJmHX_ZGwaMDOyw73Vx85-8SboUT6vPHon1qFRFWo="
          imagePosition="left"
          onLearnMoreClick={handleLearnMore}
        />
        
        <FeatureSection
          id="feature-3"
          title="Automated Workflows"
          description="Eliminate repetitive tasks with our intuitive automation builder. Set up triggers and actions to create powerful workflows that save you time and reduce errors."
          imageUrl="https://images.unsplash.com/photo-1677756119517-756a188d2d94?q=80&w=800"
          imagePosition="right"
          onLearnMoreClick={handleLearnMore}
        />
        
        <PricingSection />
        <TestimonialsSection />
        <ContactSection 
          message={contactMessage}
          setMessage={setContactMessage}
        />
      </main>
      <Footer />
    </div>
  );
};

export default App;