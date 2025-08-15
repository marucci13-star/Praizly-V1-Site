/**
 * Section explaining the onboarding workflow.  
 *  
 * A four‑step list illustrates how Praizly integrates with PracticeFusion and
 * automates the review collection process. The component adapts from a
 * vertical layout on small screens to a horizontal layout on larger
 * screens.
 */
export default function HowItWorks() {
  const steps = [
    {
      step: 1,
      title: 'Connect PracticeFusion',
      text: 'Secure and direct connection in minutes with no extra software.',
    },
    {
      step: 2,
      title: 'Automated Outreach',
      text: 'Patients receive a friendly message after their visit that asks for feedback.',
    },
    {
      step: 3,
      title: 'Smart Feedback Routing',
      text: 'Positive reviews go to Google and Healthgrades. Negative feedback goes to a private form for your team.',
    },
    {
      step: 4,
      title: 'Continuous Results',
      text: 'Your reputation grows while your team focuses on care.',
    },
  ];
  return (
    <section id="how-it-works" className="py-20 bg-brand-card">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center text-brand-text">
          How Praizly Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item, idx) => (
            <div key={idx} className="flex flex-col items-start">
              <div className="flex items-center justify-center w-10 h-10 mb-4 rounded-full bg-brand-accent text-brand-bg font-bold">
                {item.step}
              </div>
              <h3 className="text-lg font-semibold text-brand-text mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-brand-muted leading-snug">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}