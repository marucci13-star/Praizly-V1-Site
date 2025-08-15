import { useEffect, useState } from 'react';

/**
 * Footer with navigation columns and a dynamic copyright notice.  
 *  
 * The component calculates the current year on mount so the page remains up
 * to date without needing manual updates each January. Links are grouped
 * semantically to aid discoverability.  
 */
export default function Footer() {
  const [year, setYear] = useState(null);
  useEffect(() => {
    // Only run on client
    setYear(new Date().getFullYear());
  }, []);
  const columns = [
    {
      title: 'Praizly',
      links: [
        { label: 'How It Works', href: '#how-it-works' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'FAQ', href: '#faq' },
      ],
    },
    {
      title: 'Get Started',
      links: [
        { label: 'Book a Call', href: '#book' },
        { label: 'Watch Demo', href: '#demo' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
      ],
    },
    {
      title: 'Blog',
      links: [
        { label: 'Latest Posts', href: '/blog' },
      ],
    },
  ];
  return (
    <footer className="py-16 bg-brand-card" id="footer">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-8">
          {columns.map((col, idx) => (
            <div key={idx}>
              <h4 className="text-lg font-semibold text-brand-text mb-3">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-brand-muted hover:text-brand-accent transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-brand-border pt-6 text-center text-xs text-brand-muted">
          © {year || '—'} Praizly. All rights reserved.
        </div>
      </div>
    </footer>
  );
}