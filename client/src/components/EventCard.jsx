import StatusTag from './StatusTag';

const EventCard = ({ event, onGetTickets }) => {
  const formattedDate = event?.dateTime
    ? new Date(event.dateTime).toLocaleString()
    : 'Date not available';

  return (
    <article className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <div className="h-44 w-full bg-slate-200">
        {event.imageUrl ? (
          <img
            src={event.imageUrl}
            alt={event.title}
            className="h-full w-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-500">No image</div>
        )}
      </div>

      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 text-lg font-semibold text-slate-900">{event.title}</h3>
          <StatusTag status={event.status} />
        </div>

        <div className="space-y-1 text-sm text-slate-600">
          <p>{formattedDate}</p>
          <p>{event.venueName || 'Venue TBD'}</p>
          <p>{event.city}</p>
        </div>

        <p className="line-clamp-3 text-sm text-slate-700">{event.description || 'No description available.'}</p>

        <button
          type="button"
          onClick={() => onGetTickets(event)}
          className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
        >
          GET TICKETS
        </button>
      </div>
    </article>
  );
};

export default EventCard;
