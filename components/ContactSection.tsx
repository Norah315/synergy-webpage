import React, { useState, useRef } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface ContactSectionProps {
  message: string;
  setMessage: (message: string) => void;
}

const ContactSection: React.FC<ContactSectionProps> = ({ message, setMessage }) => {
  const { ref, isVisible } = useScrollAnimation<HTMLDivElement>();
  const [submitted, setSubmitted] = useState(false);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd handle form submission here (e.g., API call)
    console.log('Form submitted!');
    setSubmitted(true);
  };

  return (
    <section id="contact" ref={ref} className="py-20 lg:py-32 bg-slate-50 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className={`text-center lg:text-left transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-slate-900">Ready to Dive In?</h2>
            <p className="mt-4 text-lg text-slate-600">
              Request a demo or speak with our team to see how Synergy can accelerate your workflow. Fill out the form, and we'll be in touch shortly.
            </p>
            <div className="mt-8 space-y-4 text-slate-600 inline-block text-left">
                <p>✓ Fast-track your projects</p>
                <p>✓ Improve team collaboration</p>
                <p>✓ Gain actionable insights</p>
            </div>
          </div>
          
          <div className={`transition-all duration-1000 ease-out delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-xl shadow-sky-900/10">
              {submitted ? (
                <div className="text-center py-12">
                  <h3 className="text-2xl font-semibold text-slate-900">Thank You!</h3>
                  <p className="mt-2 text-slate-600">Your request has been sent. We'll get back to you soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="sr-only">Full Name</label>
                    <input type="text" name="name" id="name" required placeholder="Full Name" className="w-full bg-slate-100 border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors" />
                  </div>
                   <div>
                    <label htmlFor="email" className="sr-only">Email Address</label>
                    <input type="email" name="email" id="email" required placeholder="Email Address" className="w-full bg-slate-100 border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors" />
                  </div>
                   <div>
                    <label htmlFor="company" className="sr-only">Company</label>
                    <input type="text" name="company" id="company" placeholder="Company Name" className="w-full bg-slate-100 border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors" />
                  </div>
                   <div>
                    <label htmlFor="message" className="sr-only">Message</label>
                    <textarea 
                      ref={messageInputRef}
                      name="message" 
                      id="message" 
                      rows={4} 
                      placeholder="How can we help?" 
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-slate-100 border-slate-300 rounded-lg px-4 py-3 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors"></textarea>
                  </div>
                  <div>
                    <button type="submit" className="w-full px-8 py-3 bg-sky-500 text-white font-semibold rounded-lg shadow-lg hover:bg-sky-600 transform hover:scale-105 transition-all duration-300">
                      Request Demo
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;