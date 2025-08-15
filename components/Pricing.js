import { FiCheck } from 'react-icons/fi';

/**
 * Pricing section presenting a simple subscription plan.  
 *  
 * The plan includes a list of features and a separate panel for add‑ons to
 * scale the service as a practice grows. A clear call to action directs
 * visitors to the booking section.
 */
export default function Pricing() {
  const features = [
    '1 provider and 1 location',
    'Unlimited review requests',
    'PracticeFusion integration',
    'All features included',
    'Cancel anytime',
  ];
  const addons = [
    {
      label: 'Additional provider at same location',
      price: '+$39 per month each',
    },
    {
      label: 'Additional location',
      price: '+$29 per month each',
    },
    {
      label: 'Volume discount for 5 or more total seats',
      price: '10% off',
    },
  ];
  return (
    <section id="pricing" className="py-24 bg-brand-card">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-brand-text">
          Simple and Transparent Pricing
        </h2>
        <div className="max-w-3xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Plan card */}
          <div className="flex flex-col bg-brand-bg border border-brand-border rounded-xl shadow-soft p-8">
            <h3 className="text-xl font-semibold mb-2 text-brand-text">Base</h3>
            <div className="flex items-baseline space-x-2 mb-4">
              <span className="text-4xl font-extrabold text-brand-accent">$79</span>
              <span className="text-base text-brand-muted">/month</span>
            </div>
            <ul className="space-y-2 mb-6">
              {features.map((feat) => (
                <li key={feat} className="flex items-start space-x-2 text-sm">
                  <FiCheck className="w-4 h-4 text-brand-accent mt-0.5" />
                  <span className="text-brand-muted">{feat}</span>
                </li>
              ))}
            </ul>
            <a
              href="#book"
              className="inline-block text-center px-5 py-3 rounded-md text-sm font-semibold text-brand-bg bg-brand-accent hover:bg-brand-accent/80 transition-colors"
            >
              Get Started
            </a>
          </div>
          {/* Add‑ons */}
          <div className="flex flex-col bg-brand-bg border border-brand-border rounded-xl shadow-soft p-8">
            <h4 className="text-lg font-semibold mb-4 text-brand-text">
              Scale as you grow
            </h4>
            <ul className="space-y-2 mb-4">
              {addons.map((addon) => (
                <li key={addon.label} className="flex flex-col text-sm">
                  <span className="text-brand-text font-medium">
                    {addon.label}
                  </span>
                  <span className="text-brand-muted">{addon.price}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-brand-muted">
              Seats equals total providers plus total locations billed.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}