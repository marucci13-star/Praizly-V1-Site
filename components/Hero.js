import { FiZap, FiTrendingUp, FiShield, FiLock, FiStar, FiPlay } from 'react-icons/fi';

/**
 * Hero section introduces the product with a headline, description and a list
 * of benefits. On larger screens a video preview occupies the right half of
 * the section.  
 *  
 * The background uses a radial gradient to subtly draw attention towards the
 * content area. A play button overlays the preview image to hint at video
 * functionality; for this example the button simply anchors to the demo
 * section further down the page.
 */
export default function Hero() {
  const features = [
    {
      icon: FiZap,
      title: 'Effortless Setup',
      text: 'Instant connection through your existing PracticeFusion account.',
    },
    {
      icon: FiTrendingUp,
      title: 'Hands Free Growth',
      text: 'Positive reviews are posted automatically without staff asking.',
    },
    {
      icon: FiShield,
      title: 'Reputation Protection',
      text: 'Negative feedback goes to your team privately for follow up.',
    },
  ];
  return (
    <section
      id="hero"
      className="relative overflow-hidden pt-28 sm:pt-36 pb-24 sm:pb-32 bg-brand-bg"
    >
      {/* radial gradient backdrop */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(1200px 600px at 50% -10%, rgba(96,165,250,0.15), transparent)',
        }}
      />
      <div className="relative max-w-7xl mx-auto px-6 md:px-8 flex flex-col lg:flex-row items-center lg:items-start gap-12">
        {/* Left side: text and actions */}
        <div className="flex-1 max-w-xl space-y-6">
          <span className="inline-flex items-center space-x-2 text-sm px-3 py-1 bg-brand-card border border-brand-border rounded-md text-brand-muted">
            <FiShield className="w-4 h-4 text-brand-accent" />
            <span>Integrated with PracticeFusion</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-text">
            Your Reputation On Autopilot
          </h1>
          <p className="text-base sm:text-lg text-brand-muted max-w-md">
            Praizly connects directly with PracticeFusion to automatically collect
            positive reviews for Google and Healthgrades while routing negative
            feedback to your team before it ever goes public. No extra work. No
            tech headaches.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((item) => (
              <div key={item.title} className="flex space-x-4">
                <div className="flex-shrink-0">
                  <item.icon className="w-6 h-6 text-brand-accent" />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-brand-text">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm text-brand-muted leading-snug">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {/* Call to action row */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4">
            <a
              href="#demo"
              className="flex items-center justify-center px-5 py-3 rounded-md text-brand-bg bg-brand-accent hover:bg-brand-accent/80 text-sm font-semibold"
            >
              See How It Works in 60 Seconds
            </a>
            <a
              href="#book"
              className="flex items-center justify-center px-5 py-3 rounded-md text-sm font-semibold text-brand-accent border border-brand-accent hover:bg-brand-accent/10"
            >
              Book My Call
            </a>
          </div>
          <div className="flex items-center space-x-3 pt-3">
            <span className="inline-flex items-center space-x-1 text-sm px-3 py-1 bg-transparent border border-brand-border rounded-md text-brand-muted">
              <FiLock className="w-4 h-4 text-brand-accent" />
              <span>HIPAA Conscious</span>
            </span>
            <span className="inline-flex items-center space-x-1 text-sm px-3 py-1 bg-transparent border border-brand-border rounded-md text-brand-muted">
              <FiStar className="w-4 h-4 text-brand-accent" />
              <span>Google Reviews</span>
            </span>
          </div>
        </div>
        {/* Right side: video preview */}
        <div className="flex-1 w-full max-w-lg">
          <div className="relative rounded-2xl overflow-hidden shadow-soft">
            {/* Use the provided user image as a backdrop. The overlay darkens
                the image to improve contrast for the play button. */}
            <img
              src="/images/praizly-bg.png"
              alt="Praizly logo and brand graphic"
              className="w-full h-auto object-cover"
            />
            <div className="absolute inset-0 bg-black/40" />
            <a
              href="#demo"
              className="absolute inset-0 flex items-center justify-center"
              aria-label="Watch the demo video"
            >
              <span className="flex items-center justify-center w-16 h-16 rounded-full bg-brand-accent/90 hover:bg-brand-accent text-brand-bg transition-colors">
                <FiPlay className="w-6 h-6" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}