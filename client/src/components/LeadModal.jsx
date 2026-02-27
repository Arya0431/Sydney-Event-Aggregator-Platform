import { useEffect, useState } from 'react';
import api from '../api/axios';

const LeadModal = ({ isOpen, event, onClose }) => {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setEmail('');
      setConsent(false);
      setSubmitting(false);
      setError('');
    }
  }, [isOpen]);

  if (!isOpen || !event) {
    return null;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!consent) {
      setError('Consent is required to continue.');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      await api.post('/leads', {
        eventId: event._id,
        email,
        consent,
        sourceUrl: event.originalUrl
      });

      window.location.href = event.originalUrl;
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit lead');
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-lg">
        <div className="mb-4 flex items-start justify-between gap-2">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Get Tickets</h2>
            <p className="text-xs text-slate-600">{event.title}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md px-2 py-1 text-sm text-slate-600 hover:bg-slate-100"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label htmlFor="leadEmail" className="mb-1 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="leadEmail"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-slate-300 focus:ring"
              placeholder="you@example.com"
            />
          </div>

          <label className="flex items-start gap-2 text-xs text-slate-700">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5"
            />
            I consent to sharing my email for event updates and ticketing communication.
          </label>

          {error ? <p className="text-xs text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {submitting ? 'Submitting...' : 'Continue to Tickets'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LeadModal;
