import { FiClock, FiAlertCircle, FiStar } from 'react-icons/fi';

/**
 * Section describing the pain points that Praizly solves.  
 *  
 * The design uses three cards arranged responsively. Each card contains an
 * icon, a title and a short description. On smaller screens the cards
 * stack vertically for better readability.
 */
export default function Problem() {
  const cards = [
    {
      icon: FiClock,
      title: 'No Time To Ask',
      text: 'Busy teams rarely ask every patient for a review.',
    },
    {
      icon: FiAlertCircle,
      title: 'Public Negatives',
      text: 'Issues can appear online before you can address them.',
    },
    {
      icon: FiStar,
      title: 'Lost Goodwill',
      text: 'Happy patient experiences do not always reach Google.',
    },
  ];
  return (
    <section
      id="problem"
      className="py-20 bg-brand-bg text-brand-text"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
          Online reviews can make or break your practice
        </h2>
        <div className="grid gap-8 md:grid-cols-3">
          {cards.map((card) => (
            <div
              key={card.title}
              className="flex flex-col items-start p-6 bg-brand-card border border-brand-border rounded-xl shadow-soft"
            >
              <div className="mb-4 flex items-center justify-center w-10 h-10 rounded-md bg-brand-accent/10 text-brand-accent">
                <card.icon className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-brand-text">
                {card.title}
              </h3>
              <p className="text-sm text-brand-muted">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}