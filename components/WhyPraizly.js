import { FiSmile, FiEyeOff, FiCreditCard, FiActivity } from 'react-icons/fi';

/**
 * Section highlighting key differentiators for Praizly.  
 *  
 * The component displays four items arranged in two columns on larger
 * screens and stacked on smaller screens. Each item uses a unique icon
 * drawn from the Feather icon set to reinforce the benefit message.
 */
export default function WhyPraizly() {
  const items = [
    {
      icon: FiSmile,
      title: 'No Training Needed',
      text: 'If you can log in to PracticeFusion you can use Praizly.',
    },
    {
      icon: FiEyeOff,
      title: 'Invisible To Staff',
      text: 'Runs in the background with no scripts and no awkward conversations.',
    },
    {
      icon: FiCreditCard,
      title: 'Affordable and Transparent',
      text: 'Clear pricing with all features included.',
    },
    {
      icon: FiActivity,
      title: 'Designed For Small and Mid Size Practices',
      text: 'Purpose built for specialty and primary care groups.',
    },
  ];
  return (
    <section id="why-praizly" className="py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center text-brand-text">
          Built for Healthcare Teams
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
          {items.map((item, idx) => (
            <div key={idx} className="flex space-x-4 p-6 bg-brand-card border border-brand-border rounded-xl shadow-soft">
              <item.icon className="w-6 h-6 mt-1 text-brand-accent flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-brand-text mb-1">
                  {item.title}
                </h3>
                <p className="text-sm text-brand-muted leading-snug">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}