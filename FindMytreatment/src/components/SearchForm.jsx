export default function SearchForm({ filters, setFilters, onSearch }) {
  const locations = ['Chennai', 'Coimbatore', 'Madurai', 'Trichy'];
  const treatments = ['emergency care', 'rabies vaccine', 'tetanus', 'cardiac surgery', 'orthopedics', 'neurology', 'oncology', 'spine surgery'];
  const insurances = ['Star Health', 'ICICI Lombard', 'HDFC Ergo', 'Bajaj Allianz', 'United India Insurance', 'New India Assurance', 'National Insurance', 'Oriental Insurance'];

  const handleChange = e => setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = e => { e.preventDefault(); onSearch(); };
  const handleReset = () => { setFilters({ location: '', treatment: '', insurance: '' }); onSearch(); };

  return (
    <div className="bg-white rounded-[22px] shadow-[0_24px_56px_rgba(0,0,0,0.14),0_1px_12px_rgba(0,0,0,0.08)] px-10 py-9 border-[2px] border-slate-200">
      {/* Header */}
      <div className="flex items-center gap-3 mb-7">
        <div className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#eff6ff] to-[#dbeafe] flex items-center justify-center">
          <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#0057b8" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div>
          <h2 className="font-manrope font-extrabold text-[18px] text-[#0f172a] mb-0.5">
            Find the Right Hospital
          </h2>
          <p className="font-inter text-[13px] text-text-muted">
            Filter by location, treatment need, and your insurance plan
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5 mb-6">
          {/* Location */}
          <div>
            <label className="block font-manrope font-bold text-[11px] tracking-wider uppercase text-text-muted mb-2">
              📍 Location <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <select name="location" value={filters.location} onChange={handleChange}
                className="input-base appearance-none cursor-pointer pr-10">
                <option value="">All Cities</option>
                {locations.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#64748b" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Treatment */}
          <div>
            <label className="block font-manrope font-bold text-[11px] tracking-wider uppercase text-text-muted mb-2">🏥 Treatment</label>
            <div className="relative">
              <select name="treatment" value={filters.treatment} onChange={handleChange}
                className="input-base appearance-none cursor-pointer pr-10">
                <option value="">All Treatments</option>
                {treatments.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#64748b" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Insurance */}
          <div>
            <label className="block font-manrope font-bold text-[11px] tracking-wider uppercase text-text-muted mb-2">🛡️ Insurance</label>
            <div className="relative">
              <select name="insurance" value={filters.insurance} onChange={handleChange}
                className="input-base appearance-none cursor-pointer pr-10">
                <option value="">All Plans</option>
                {insurances.map(i => <option key={i} value={i}>{i}</option>)}
              </select>
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#64748b" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 items-center">
          <button type="submit" className="btn-primary flex items-center gap-2">
            <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search Hospitals
          </button>
          <button type="button" onClick={handleReset}
            className="font-inter font-semibold text-sm text-text-muted bg-[#f1f5f9] border-none px-5 py-3 rounded-full cursor-pointer transition-all duration-200 hover:bg-[#e2e8f0] hover:text-[#334155] active:scale-95">
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}
