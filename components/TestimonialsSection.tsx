
import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  companyLogoUrl: string;
  animationDelay: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ quote, author, role, companyLogoUrl, animationDelay }) => {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`bg-white p-6 rounded-lg border border-slate-200 transition-all duration-700 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: animationDelay }}
    >
      <div className="flex-grow">
        <blockquote className="text-slate-600 italic">“{quote}”</blockquote>
      </div>
      <div className="mt-6 flex items-center">
        <div className="flex-shrink-0">
          <img className="h-10 w-10 rounded-full object-cover" src={`https://i.pravatar.cc/40?u=${author}`} alt={author} />
        </div>
        <div className="ml-4">
          <div className="font-semibold text-slate-900">{author}</div>
          <div className="text-slate-500 text-sm">{role}</div>
        </div>
        <img className="h-6 ml-auto grayscale opacity-60" src={companyLogoUrl} alt="Company Logo" />
      </div>
    </div>
  );
};

const testimonials = [
  {
    quote: "Synergy has completely revolutionized our development cycle. We're shipping features twice as fast with fewer bugs. It's an absolute game-changer.",
    author: 'Sarah Johnson',
    role: 'CTO, Innovate Inc.',
    companyLogoUrl: 'https://media.istockphoto.com/id/1312188095/vector/construction-building-logo-icon-design-vector.jpg?s=612x612&w=0&k=20&c=6oLeiOwY-cpF9zYNjW9K6fDtlIz7yVHsJXuxzXpsVVQ=',
  },
  {
    quote: "The collaboration tools are second to none. Our distributed team feels more connected and aligned than ever before. I can't imagine working without it.",
    author: 'Michael Chen',
    role: 'Lead Engineer, Tech Solutions',
    companyLogoUrl: 'https://media.istockphoto.com/id/1705316992/photo/apple-store-at-5th-ave-in-manhattan-new-york-city.jpg?s=612x612&w=0&k=20&c=CSOmNUp9s1C0MbqnH83fBJhvYbvoayHkQzIggMZSxkg=',
  },
  {
    quote: "From analytics to deployment, everything is in one place. The amount of time we've saved by consolidating our toolchain is incredible.",
    author: 'Jessica Rodriguez',
    role: 'Product Manager, Future Labs',
    companyLogoUrl: 'https://media.istockphoto.com/id/1277253703/vector/white-and-black-handshake-line-icon-concept-business-partners-greeting-sign-on-white.jpg?s=612x612&w=0&k=20&c=5qfKJTsR0NiB01SZAR8OKnPQxSzlhNWT7ClLE1EcJWI=',
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 lg:py-32 bg-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">
            Loved by Teams Worldwide
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-slate-600">
            See how Synergy is empowering developers to build amazing things.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.author}
              {...testimonial}
              animationDelay={`${index * 150}ms`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;