import StatusTag from './StatusTag';

const EventTable = ({ events, selectedEventId, onSelectEvent, loading }) => {
  if (loading) {
    return <p className="text-sm text-slate-600">Loading dashboard table...</p>;
  }

  if (!events.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-sm">
        No events found.
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <div className="max-h-[520px] overflow-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Title</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Date</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">City</th>
              <th className="px-4 py-3 text-left font-semibold text-slate-700">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {events.map((event) => {
              const isSelected = selectedEventId === event._id;

              return (
                <tr
                  key={event._id}
                  className={`cursor-pointer transition ${isSelected ? 'bg-slate-100' : 'hover:bg-slate-50'}`}
                  onClick={() => onSelectEvent(event._id)}
                >
                  <td className="px-4 py-3 text-slate-800">{event.title}</td>
                  <td className="px-4 py-3 text-slate-600">{new Date(event.dateTime).toLocaleDateString()}</td>
                  <td className="px-4 py-3 text-slate-600">{event.city}</td>
                  <td className="px-4 py-3">
                    <StatusTag status={event.status} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EventTable;
