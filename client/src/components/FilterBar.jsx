const FilterBar = ({ filters, setFilters }) => {
  const handleChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="grid gap-3 md:grid-cols-4">
        <div>
          <label htmlFor="city" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            City
          </label>
          <input
            id="city"
            value={filters.city}
            onChange={(e) => handleChange('city', e.target.value)}
            placeholder="Sydney"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-slate-300 focus:ring"
          />
        </div>

        <div>
          <label htmlFor="keyword" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            Keyword
          </label>
          <input
            id="keyword"
            value={filters.keyword}
            onChange={(e) => handleChange('keyword', e.target.value)}
            placeholder="Music, Tech, Food"
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-slate-300 focus:ring"
          />
        </div>

        <div>
          <label htmlFor="fromDate" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            From Date
          </label>
          <input
            id="fromDate"
            type="date"
            value={filters.fromDate}
            onChange={(e) => handleChange('fromDate', e.target.value)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-slate-300 focus:ring"
          />
        </div>

        <div>
          <label htmlFor="toDate" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">
            To Date
          </label>
          <input
            id="toDate"
            type="date"
            value={filters.toDate}
            onChange={(e) => handleChange('toDate', e.target.value)}
            className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none ring-slate-300 focus:ring"
          />
        </div>
      </div>
    </div>
  );
};

export default FilterBar;
