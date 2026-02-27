import { useEffect, useMemo, useState } from 'react';
import api from '../api/axios';
import EventCard from '../components/EventCard';
import LeadModal from '../components/LeadModal';

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);

  const activeEvents = useMemo(
    () => events.filter((event) => event.status !== 'inactive'),
    [events]
  );

  const fetchEvents = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/events');
      setEvents(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch events');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const openLeadModal = (event) => {
    setSelectedEvent(event);
    setIsLeadModalOpen(true);
  };

  const closeLeadModal = () => {
    setIsLeadModalOpen(false);
    setSelectedEvent(null);
  };

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Discover Sydney Events</h1>
        <p className="max-w-2xl text-sm text-slate-600 md:text-base">
          Explore curated Sydney events from multiple sources. Click GET TICKETS to continue to the official event page.
        </p>
      </div>

      {loading ? <p className="text-sm text-slate-600">Loading events...</p> : null}
      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      {!loading && !error ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {activeEvents.map((event) => (
            <EventCard key={event._id} event={event} onGetTickets={openLeadModal} />
          ))}
        </div>
      ) : null}

      {!loading && !error && activeEvents.length === 0 ? (
        <p className="text-sm text-slate-600">No events available right now.</p>
      ) : null}

      <LeadModal
        isOpen={isLeadModalOpen}
        event={selectedEvent}
        onClose={closeLeadModal}
      />
    </section>
  );
};

export default Home;
