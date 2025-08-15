/**
 * Final call‑to‑action section encouraging visitors to take the next step.  
 *  
 * A radial gradient draws the eye toward the centre of the section. Two
 * buttons offer options to book a call or watch the demo.
 */
export default function FinalCTA() {
  return (
    <section
      id="final-cta"
      className="py-24 relative"
      style={{
        background:
          'radial-gradient(1200px 600px at 50% 110%, rgba(96,165,250,0.12), transparent)',
      }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-8 text-brand-text">
          See how easy it is to protect and grow your online reputation
        </h2>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
          <a
            href="#book"
            className="px-6 py-3 rounded-md text-sm font-semibold text-brand-bg bg-brand-accent hover:bg-brand-accent/80"
          >
            Book My Call
          </a>
          <a
            href="#demo"
            className="px-6 py-3 rounded-md text-sm font-semibold text-brand-accent border border-brand-accent hover:bg-brand-accent/10"
          >
            Watch 60 Second Demo
          </a>
        </div>
      </div>
    </section>
  );
}