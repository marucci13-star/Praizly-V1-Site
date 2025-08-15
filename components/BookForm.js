import { useState } from 'react';
import { formatISO } from 'date-fns';

/**
 * A form for booking a 15 minute call.  
 *  
 * The component manages its own local state and sends a POST request to the
 * serverless function at `/api/book`. A hidden “trap” field is included as a
 * honeypot; bots that fill this field will be rejected by the API. Upon
 * successful submission the form is replaced with a friendly thank you
 * message.
 */
export default function BookForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    practice: '',
    providers: '',
    locations: '',
    time: '',
    notes: '',
    trap: '',
    consent: false,
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    // Basic validation for required fields.
    const { name, email, practice, providers, locations, consent } = formData;
    if (!name || !email || !practice || !providers || !locations) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!consent) {
      setError('You must agree to be contacted about your request and accept the Privacy Policy.');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message || 'Something went wrong');
      }
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="mt-6 p-6 bg-brand-card border border-brand-border rounded-lg text-center text-brand-text">
        <p className="text-lg font-semibold mb-2">Thanks!</p>
        <p className="text-sm text-brand-muted">
          We received your request and will confirm shortly.
        </p>
      </div>
    );
  }
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500 rounded-md text-red-400 text-sm">
          {error}
        </div>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="flex flex-col">
          <label htmlFor="name" className="text-sm font-medium text-brand-text mb-1">
            Full Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            autoComplete="name"
            required
            className="bg-brand-card border border-brand-border rounded-md px-3 py-2 text-sm text-brand-text placeholder-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-accent"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="email" className="text-sm font-medium text-brand-text mb-1">
            Work Email<span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
            required
            className="bg-brand-card border border-brand-border rounded-md px-3 py-2 text-sm text-brand-text placeholder-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-accent"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="phone" className="text-sm font-medium text-brand-text mb-1">
            Phone
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            autoComplete="tel"
            className="bg-brand-card border border-brand-border rounded-md px-3 py-2 text-sm text-brand-text placeholder-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-accent"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="practice" className="text-sm font-medium text-brand-text mb-1">
            Practice Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="practice"
            name="practice"
            value={formData.practice}
            onChange={handleChange}
            required
            className="bg-brand-card border border-brand-border rounded-md px-3 py-2 text-sm text-brand-text placeholder-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-accent"
          />
        </div>
        <div className="flex flex-col">
          <label htmlFor="providers" className="text-sm font-medium text-brand-text mb-1">
            Number of Providers<span className="text-red-500">*</span>
          </label>
          <select
            id="providers"
            name="providers"
            value={formData.providers}
            onChange={handleChange}
            required
            className="bg-brand-card border border-brand-border rounded-md px-3 py-2 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-accent"
          >
            <option value="" disabled>
              Select...
            </option>
            <option value="1">1</option>
            <option value="2 to 4">2 to 4</option>
            <option value="5 to 9">5 to 9</option>
            <option value="10 or more">10 or more</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label htmlFor="locations" className="text-sm font-medium text-brand-text mb-1">
            Number of Locations<span className="text-red-500">*</span>
          </label>
          <select
            id="locations"
            name="locations"
            value={formData.locations}
            onChange={handleChange}
            required
            className="bg-brand-card border border-brand-border rounded-md px-3 py-2 text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-accent"
          >
            <option value="" disabled>
              Select...
            </option>
            <option value="1">1</option>
            <option value="2">2</option>
            <option value="3 to 5">3 to 5</option>
            <option value="6 or more">6 or more</option>
          </select>
        </div>
        <div className="flex flex-col">
          <label htmlFor="time" className="text-sm font-medium text-brand-text mb-1">
            Preferred Time
          </label>
          <input
            type="datetime-local"
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="bg-brand-card border border-brand-border rounded-md px-3 py-2 text-sm text-brand-text placeholder-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-accent"
          />
        </div>
      </div>
      <div className="flex flex-col">
        <label htmlFor="notes" className="text-sm font-medium text-brand-text mb-1">
          Anything we should know
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          value={formData.notes}
          onChange={handleChange}
          className="bg-brand-card border border-brand-border rounded-md px-3 py-2 text-sm text-brand-text placeholder-brand-muted focus:outline-none focus:ring-2 focus:ring-brand-accent"
        />
      </div>
      {/* Honeypot field, hidden from users */}
      <div className="hidden">
        <label htmlFor="trap">Leave this field empty</label>
        <input
          type="text"
          id="trap"
          name="trap"
          value={formData.trap}
          onChange={handleChange}
        />
      </div>
      {/* Consent checkbox */}
      <div className="flex items-start space-x-2">
        <input
          type="checkbox"
          id="consent"
          name="consent"
          checked={formData.consent}
          onChange={handleChange}
          className="mt-1 flex-shrink-0 w-4 h-4 text-brand-accent border-brand-border rounded focus:ring-brand-accent"
        />
        <label htmlFor="consent" className="text-sm text-brand-muted">
          I agree to be contacted about my request and accept the{' '}
          <a href="/privacy" className="underline text-brand-accent">Privacy Policy</a>.
        </label>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full md:w-auto px-6 py-3 rounded-md text-sm font-semibold text-brand-bg bg-brand-accent hover:bg-brand-accent/80 disabled:opacity-50"
      >
        {loading ? 'Submitting…' : 'Request Call'}
      </button>
    </form>
  );
}