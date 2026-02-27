import StatusTag from './StatusTag';

const EventPreview = ({ event }) => {
  if (!event) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-sm">
        Select an event to preview details.
      </div>
    );
  }

  return (
    <aside className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="text-lg font-semibold text-slate-900">Event Preview</h2>
        <StatusTag status={event.status} />
      </div>

      <div className="space-y-2 text-sm text-slate-700">
        <p><span className="font-semibold">Title:</span> {event.title}</p>
        <p><span className="font-semibold">Date:</span> {new Date(event.dateTime).toLocaleString()}</p>
        <p><span className="font-semibold">Venue:</span> {event.venueName || 'N/A'}</p>
        <p><span className="font-semibold">Address:</span> {event.venueAddress || 'N/A'}</p>
        <p><span className="font-semibold">Category:</span> {event.category || 'N/A'}</p>
        <p><span className="font-semibold">Source:</span> {event.sourceName}</p>
        <p className="pt-1 text-slate-600">{event.description || 'No description available.'}</p>
      </div>

      <a
        href={event.originalUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex rounded-md bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-700"
      >
        Open Original Event
      </a>
    </aside>
  );
};

export default EventPreview;
