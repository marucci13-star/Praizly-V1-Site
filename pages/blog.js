import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

/**
 * Blog listing page.  
 *  
 * This page renders a simple grid of recent posts. Each post card displays
 * a thumbnail, title, publication date and a short excerpt. Links to full
 * articles are provided for future expansion. While only three sample
 * posts are included here, new posts can be added by editing the `posts`
 * array.
 */
export default function Blog() {
  const posts = [
    {
      slug: 'why-online-reviews-matter',
      title: 'Why Online Reviews Matter for Healthcare Practices',
      excerpt: 'Online reviews are a critical component of patient decision making. We explore why investing in your online reputation leads to more loyal patients.',
      date: '2024-07-01',
      image: '/images/hero-abstract1.png',
    },
    {
      slug: 'how-to-respond-to-negative-reviews',
      title: 'How to Respond to Negative Reviews and Protect Your Reputation',
      excerpt: 'Negative feedback can appear online without warning. Learn how to respond gracefully and turn detractors into advocates.',
      date: '2024-08-05',
      image: '/images/hero-abstract2.png',
    },
    {
      slug: 'practicefusion-integration-benefits',
      title: 'Integrating Praizly with PracticeFusion: A Seamless Workflow',
      excerpt: 'Connecting Praizly to your existing EHR is quick and painless. Here’s what to expect and how your practice benefits.',
      date: '2024-09-15',
      image: '/images/hero-abstract1.png',
    },
  ];
  return (
    <>
      <Head>
        <title>Praizly Blog – Insights for Healthcare Providers</title>
        <meta
          name="description"
          content="Read the latest articles about online reviews, reputation management and PracticeFusion integration."
        />
      </Head>
      <Navbar />
      <main className="pt-24 pb-20 bg-brand-bg min-h-screen">
        <section className="mb-16">
          <div className="max-w-4xl mx-auto px-6 md:px-8 text-center">
            <h1 className="text-4xl font-extrabold text-brand-text mb-4">Praizly Blog</h1>
            <p className="text-base text-brand-muted">
              Insights and best practices for managing your online reputation and making the most of your EHR.
            </p>
          </div>
        </section>
        <section>
          <div className="max-w-6xl mx-auto px-6 md:px-8 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <article key={post.slug} className="flex flex-col overflow-hidden bg-brand-card border border-brand-border rounded-xl shadow-soft">
                <a href={`/blog/${post.slug}`} className="block">
                  <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
                </a>
                <div className="p-5 flex flex-col flex-1">
                  <div className="text-xs text-brand-muted mb-1">
                    {new Date(post.date).toLocaleDateString(undefined, {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </div>
                  <h3 className="text-lg font-semibold text-brand-text mb-2">
                    <a href={`/blog/${post.slug}`} className="hover:underline text-brand-text">
                      {post.title}
                    </a>
                  </h3>
                  <p className="text-sm text-brand-muted mb-4 flex-1">
                    {post.excerpt}
                  </p>
                  <a href={`/blog/${post.slug}`} className="text-sm font-medium text-brand-accent hover:underline">
                    Read more →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}