import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy Policy – Praizly</title>
      </Head>
      <Navbar />
      <main className="pt-24 pb-20 bg-brand-bg min-h-screen">
        <div className="max-w-4xl mx-auto px-6 md:px-8">
          <h1 className="text-3xl sm:text-4xl font-extrabold mb-4 text-brand-text">
            Privacy Policy
          </h1>
          <p className="text-sm text-brand-muted mb-4">
            This privacy policy describes how Praizly collects, uses, and protects your personal information. By using this site you agree to our policy. (This is placeholder content and should be replaced with your actual policy.)
          </p>
          <p className="text-sm text-brand-muted mb-4">
            We only collect the minimum amount of information necessary to book a call and to provide our service. We do not share or sell your information to third parties except as required to deliver the service.
          </p>
          <p className="text-sm text-brand-muted mb-4">
            If you have any questions about this privacy policy, please contact us.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}