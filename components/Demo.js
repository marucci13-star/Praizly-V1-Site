/**
 * Demo section embedding a video that illustrates how easy it is to connect
 * Praizly with PracticeFusion.  
 *  
 * A responsive container ensures the iframe maintains a 16×9 aspect ratio
 * regardless of viewport size. If the network is unavailable the browser
 * gracefully leaves the area blank. Replace the `src` URL with a relevant
 * demonstration video once you have a specific link.
 */
export default function Demo() {
  return (
    <section id="demo" className="py-20 bg-brand-card">
      <div className="max-w-5xl mx-auto px-6 md:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-brand-text">
          See the integration in action
        </h2>
        <p className="text-base text-brand-muted mb-8 max-w-2xl mx-auto">
          Watch a short demonstration showing how Praizly connects seamlessly to your existing PracticeFusion account and collects reviews on autopilot.
        </p>
        <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
            title="Praizly + PracticeFusion demo"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full rounded-xl border border-brand-border shadow-soft"
          ></iframe>
        </div>
      </div>
    </section>
  );
}