/**
 * Section displaying an example of the message patients receive.  
 *  
 * The chat preview uses stacked bubbles aligned to the left for readability.
 * A small caption below reminds visitors that tone, timing and links can be
 * customised per provider and location.
 */
export default function MessageExample() {
  return (
    <section id="message-example" className="py-20 bg-brand-bg">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-brand-text">
          What Patients See
        </h2>
        <div className="max-w-md mx-auto space-y-4">
          {/* Chat bubbles */}
          <div className="flex">
            <div className="rounded-lg bg-brand-card border border-brand-border p-4 max-w-xs">
              <p className="text-sm text-brand-text">
                Hi {'{{first_name}}'}, thank you for visiting {'{{practice_name}}'} today. Your feedback helps other patients find the right care.
              </p>
              <span className="mt-2 block text-xs text-brand-muted text-right">2:14 PM</span>
            </div>
          </div>
          <div className="flex">
            <div className="rounded-lg bg-brand-card border border-brand-border p-4 max-w-xs">
              <p className="text-sm text-brand-text">
                If your experience was great please share it on Google: {'{{google_review_link}}'}. If something was not perfect tell us privately and we will make it right: {'{{private_feedback_link}}'}
              </p>
              <span className="mt-2 block text-xs text-brand-muted text-right">2:15 PM</span>
            </div>
          </div>
          <p className="text-center text-xs text-brand-muted max-w-sm mx-auto">
            Tone, timing, and links can be customised for each provider and each location.
          </p>
        </div>
      </div>
    </section>
  );
}