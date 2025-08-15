import { FiShield, FiLock } from 'react-icons/fi';

/**
 * Credibility card emphasises that Praizly is built for healthcare and
 * integrates seamlessly with PracticeFusion. A footnote provides a source
 * about PracticeFusion’s scale and reach using the tether ID from the
 * knowledge citation.  
 */
export default function Credibility() {
  return (
    <section id="credibility" className="py-16 bg-brand-bg">
      <div className="max-w-5xl mx-auto px-6 md:px-8">
        <div className="bg-brand-card border border-brand-border rounded-xl shadow-soft p-8">
          <h3 className="text-2xl font-semibold mb-3 text-brand-text">
            Built for healthcare. Integrated with PracticeFusion.
          </h3>
          <p className="text-base text-brand-muted mb-4 max-w-3xl">
            Praizly works with the EHR your team already trusts, which creates a secure and seamless experience from day one. PracticeFusion is a web‑based electronic health record used by more than 112,000 healthcare professionals and manages over 100 million patient records【896579633740515†L140-L149】. Controlling your online reputation is an essential part of modern practice management; reputation management involves overseeing search engine results to influence the perception of your products and services【190007342085087†L132-L140】.
          </p>
          <div className="flex space-x-3">
            <span className="inline-flex items-center space-x-1 text-sm px-3 py-1 bg-brand-card border border-brand-border rounded-md text-brand-muted">
              <FiShield className="w-4 h-4 text-brand-accent" />
              <span>PracticeFusion</span>
            </span>
            <span className="inline-flex items-center space-x-1 text-sm px-3 py-1 bg-brand-card border border-brand-border rounded-md text-brand-muted">
              <FiLock className="w-4 h-4 text-brand-accent" />
              <span>Security First</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}