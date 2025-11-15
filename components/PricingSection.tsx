import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const CheckIcon = () => (
  <svg className="h-6 w-6 text-sky-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
  </svg>
);

interface PricingCardProps {
  plan: string;
  price: string;
  description: string;
  features: string[];
  isFeatured: boolean;
  animationDelay: string;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, price, description, features, isFeatured, animationDelay }) => {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  
  const cardClasses = isFeatured
    ? 'border-sky-500 lg:scale-105 bg-slate-50'
    : 'border-slate-200 bg-white';

  return (
    <div
      ref={ref}
      className={`rounded-xl border p-8 space-y-6 flex flex-col transition-all duration-700 ease-out ${cardClasses} ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: animationDelay }}
    >
      {isFeatured && (
        <div className="absolute top-0 right-8 -mt-4">
          <div className="bg-sky-500 text-white text-sm font-semibold py-1 px-3 rounded-full uppercase">Most Popular</div>
        </div>
      )}
      <div className="flex-grow space-y-6">
        <h3 className="text-2xl font-bold text-slate-900">{plan}</h3>
        <p className="text-slate-600">{description}</p>
        <div className="flex items-baseline">
          <span className="text-4xl font-extrabold text-slate-900">{price}</span>
          <span className="ml-2 text-lg text-slate-500">/month</span>
        </div>
        <ul className="space-y-4">
          {features.map((feature) => (
            <li key={feature} className="flex items-start">
              <CheckIcon />
              <span className="ml-3 text-slate-600">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      <a
        href="#contact"
        className={`block w-full text-center mt-8 px-6 py-3 font-semibold rounded-lg transition-colors duration-300 ${
          isFeatured
            ? 'bg-sky-500 text-white hover:bg-sky-600'
            : 'bg-slate-900 text-white hover:bg-slate-800'
        }`}
      >
        Choose Plan
      </a>
    </div>
  );
};

const pricingPlans = [
  {
    plan: 'Starter',
    price: '$49',
    description: 'For individuals and small teams starting out.',
    features: ['10 Projects', '5GB Storage', 'Basic Analytics', 'Community Support'],
    isFeatured: false,
  },
  {
    plan: 'Pro',
    price: '$99',
    description: 'For growing businesses that need more power.',
    features: ['Unlimited Projects', '100GB Storage', 'Advanced Analytics', 'Priority Email Support', 'Automated Workflows'],
    isFeatured: true,
  },
  {
    plan: 'Enterprise',
    price: 'Custom',
    description: 'For large organizations with custom needs.',
    features: ['Everything in Pro', 'Unlimited Storage', 'Dedicated Account Manager', '24/7 Phone Support', 'SSO & Custom Integrations'],
    isFeatured: false,
  },
];

const PricingSection: React.FC = () => {
  return (
    <section id="pricing" className="py-20 lg:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            Choose the plan that's right for you. No hidden fees, ever.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 max-w-5xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <PricingCard key={plan.plan} {...plan} animationDelay={`${index * 150}ms`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;