import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Terms() {
  return (
    <>
      <Head>
        <title>Terms &amp; Conditions – Praizly</title>
      </Head>
      <Navbar />
      <main className="pt-24 pb-20 bg-brand-bg min-h-screen">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 text-brand-text">
            Terms & Conditions
          </h1>
          <p className="text-sm text-brand-muted mb-4">
            These terms and conditions govern your use of the Praizly website and services. (This is placeholder content and should be replaced with your actual terms.)
          </p>
          <p className="text-sm text-brand-muted mb-4">
            By accessing this website you accept these terms in full. Do not continue to use Praizly if you do not agree to all of the terms and conditions stated on this page.
          </p>
          <p className="text-sm text-brand-muted mb-4">
            We reserve the right to update these terms from time to time. Any changes will be posted on this page.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}