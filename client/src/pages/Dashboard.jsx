import { useEffect, useMemo, useState } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import api from '../api/axios';
import EventTable from '../components/EventTable';
import EventPreview from '../components/EventPreview';
import FilterBar from '../components/FilterBar';
import useAuth from '../hooks/useAuth';

const Dashboard = () => {
  const { isAuthenticated, loginWithGoogle } = useAuth();
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [importNotes, setImportNotes] = useState('');
  const [filters, setFilters] = useState({
    city: '',
    keyword: '',
    fromDate: '',
    toDate: ''
  });

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/events', {
        params: {
          city: filters.city || undefined,
          keyword: filters.keyword || undefined,
          fromDate: filters.fromDate || undefined,
          toDate: filters.toDate || undefined
        }
      });
      const fetchedEvents = response.data.data || [];
      setEvents(fetchedEvents);

      if (fetchedEvents.length > 0) {
        setSelectedEventId((current) => current || fetchedEvents[0]._id);
      } else {
        setSelectedEventId('');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch dashboard events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [filters.city, filters.keyword, filters.fromDate, filters.toDate]);

  const selectedEvent = useMemo(
    () => events.find((event) => event._id === selectedEventId) || null,
    [events, selectedEventId]
  );

  const handleImport = async () => {
    if (!selectedEvent) {
      return;
    }

    try {
      await api.post(`/events/import/${selectedEvent._id}`, { importNotes });
      await fetchEvents();
      setImportNotes('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to import event');
    }
  };

  if (!isAuthenticated) {
    return (
      <section className="mx-auto max-w-lg rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard Access</h1>
        <p className="mt-2 text-sm text-slate-600">
          Sign in with Google to manage imports and review event status.
        </p>

        <div className="mt-5">
          <GoogleLogin
            onSuccess={(credentialResponse) => {
              loginWithGoogle(credentialResponse.credential);
            }}
            onError={() => {
              setError('Google login failed');
            }}
          />
        </div>

        {error ? <p className="mt-4 text-sm text-red-600">{error}</p> : null}
      </section>
    );
  }

  return (
    <section className="space-y-5">
      <h1 className="text-3xl font-bold tracking-tight text-slate-900">Events Dashboard</h1>

      <FilterBar filters={filters} setFilters={setFilters} />

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <div className="grid gap-5 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <EventTable
            events={events}
            selectedEventId={selectedEventId}
            onSelectEvent={setSelectedEventId}
            loading={loading}
          />
        </div>

        <div className="space-y-3 lg:col-span-2">
          <EventPreview event={selectedEvent} />

          <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <label htmlFor="importNotes" className="mb-2 block text-sm font-medium text-slate-700">
              Import Notes (Optional)
            </label>
            <textarea
              id="importNotes"
              rows="4"
              value={importNotes}
              onChange={(e) => setImportNotes(e.target.value)}
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-slate-300 transition focus:ring"
              placeholder="Add notes for this import"
            />

            <button
              type="button"
              disabled={!selectedEvent}
              onClick={handleImport}
              className="mt-3 w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Import Selected Event
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;
