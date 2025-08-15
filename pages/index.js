import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Problem from '../components/Problem';
import HowItWorks from '../components/HowItWorks';
import WhyPraizly from '../components/WhyPraizly';
import Pricing from '../components/Pricing';
import MessageExample from '../components/MessageExample';
import FAQ from '../components/FAQ';
import Credibility from '../components/Credibility';
import FinalCTA from '../components/FinalCTA';
import Demo from '../components/Demo';
import BookForm from '../components/BookForm';
import Footer from '../components/Footer';

/**
 * Home page assembling all sections for the Praizly landing page.  
 *  
 * This component imports individual sections from the `components` directory
 * and stitches them together in the order specified by the design. A
 * Head component defines metadata for improved SEO and social sharing.
 */
export default function Home() {
  return (
    <>
      <Head>
        <title>Praizly – Your Reputation On Autopilot</title>
        <meta
          name="description"
          content="Praizly connects directly with PracticeFusion to automate Google review requests while routing negative feedback privately to your team."
        />
        <link rel="icon" href="/images/favicon.png" />
        {/* Open Graph tags for rich sharing */}
        <meta property="og:title" content="Praizly – Your Reputation On Autopilot" />
        <meta
          property="og:description"
          content="Praizly connects directly with PracticeFusion to automate Google review requests while routing negative feedback privately to your team."
        />
        <meta property="og:image" content="/images/hero-abstract1.png" />
        <meta property="og:type" content="website" />
      </Head>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <WhyPraizly />
        <Pricing />
        <MessageExample />
        <FAQ />
        <Credibility />
        {/* Demo video section */}
        <Demo />
        <FinalCTA />
        <section id="book" className="py-24 bg-brand-card">
          <div className="max-w-5xl mx-auto px-6 md:px-8">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-left text-brand-text">
              Book a 15 minute call
            </h2>
            <p className="text-base text-brand-muted mb-8 max-w-lg">
              Tell us a bit about your practice and pick a time that works. We will confirm by email.
            </p>
            <BookForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}