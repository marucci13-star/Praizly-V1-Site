import { useState } from 'react';
import { FiChevronDown } from 'react-icons/fi';

/**
 * FAQ section with a simple accordion.  
 *  
 * Each item can be individually expanded. The component ensures that only one
 * answer is visible at a time, improving readability on mobile devices.
 */
export default function FAQ() {
  const items = [
    {
      q: 'How long does setup take?',
      a: 'Most practices connect Praizly to PracticeFusion in minutes. We provide a short checklist and you are live.',
    },
    {
      q: 'Is Praizly HIPAA conscious?',
      a: 'Messages avoid protected health information. The goal is to collect general visit feedback. Sensitive comments go to a private form.',
    },
    {
      q: 'Can we customise tone and timing?',
      a: 'Yes. You can adjust wording, sender name, and send windows for each provider or location.',
    },
    {
      q: 'Where do positive reviews post?',
      a: 'Google and Healthgrades by default. Ask about additional sites if you need them later.',
    },
    {
      q: 'Do you require a contract?',
      a: 'No. It is month to month. Cancel anytime.',
    },
  ];
  const [openIndex, setOpenIndex] = useState(null);
  const toggle = (idx) => {
    setOpenIndex(idx === openIndex ? null : idx);
  };
  return (
    <section id="faq" className="py-20 bg-brand-card">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-brand-text">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {items.map((item, idx) => {
            const open = idx === openIndex;
            return (
              <div key={idx} className="border border-brand-border rounded-lg overflow-hidden">
                <button
                  onClick={() => toggle(idx)}
                  className="w-full flex justify-between items-center px-4 py-3 bg-brand-bg hover:bg-brand-bg/80 focus:outline-none"
                >
                  <span className="text-sm sm:text-base font-medium text-left text-brand-text">
                    {item.q}
                  </span>
                  <FiChevronDown
                    className={
                      'w-5 h-5 text-brand-accent transition-transform ' +
                      (open ? 'transform rotate-180' : '')
                    }
                  />
                </button>
                {open && (
                  <div className="px-4 pb-4 text-sm text-brand-muted">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}