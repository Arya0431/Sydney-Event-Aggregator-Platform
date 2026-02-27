const STATUS_STYLES = {
  new: 'bg-green-100 text-green-700 border-green-200',
  updated: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  inactive: 'bg-red-100 text-red-700 border-red-200',
  imported: 'bg-blue-100 text-blue-700 border-blue-200'
};

const StatusTag = ({ status }) => {
  const normalized = (status || 'new').toLowerCase();
  const classes = STATUS_STYLES[normalized] || STATUS_STYLES.new;

  return (
    <span className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-semibold ${classes}`}>
      {normalized}
    </span>
  );
};

export default StatusTag;
