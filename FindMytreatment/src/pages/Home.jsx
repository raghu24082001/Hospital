import { useState } from 'react';
import { Link } from 'react-router-dom';
import hospitals from '../data/hospitals';
import { filterHospitals } from '../utils/filterHospitals';
import SearchForm from '../components/SearchForm';
import HospitalCard from '../components/HospitalCard';

const STATS = [
  { value: '2,400+', label: 'Hospitals', icon: '🏥' },
  { value: '4', label: 'Cities', icon: '📍' },
  { value: '8+', label: 'Insurance Plans', icon: '🛡️' },
  { value: '24/7', label: 'Support', icon: '⏰' },
];

export default function Home() {
  const [filters, setFilters] = useState({ location: '', treatment: '', insurance: '' });
  const [results, setResults] = useState(hospitals);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = () => {
    setResults(filterHospitals(hospitals, filters));
    setHasSearched(true);
  };

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0a1628_0%,#0057b8_55%,#1d4ed8_100%)] pt-20 pb-[140px]">
        {/* Decorative blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-blue-500/15 blur-[80px]" />
          <div className="absolute -bottom-[60px] -left-[60px] w-[400px] h-[400px] rounded-full bg-emerald-500/10 blur-[60px]" />
          <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-white/[0.03] blur-[100px]" />
          {/* Dot grid */}
          <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:32px_32px]" />
        </div>

        <div className="max-w-[1280px] mx-auto px-8 relative">
          <div className="max-w-[680px]">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/18 mb-7">
              <span className="w-[7px] h-[7px] rounded-full bg-[#10b981] [box-shadow:0_0_8px_#10b981] animate-pulse" />
              <span className="font-inter font-semibold text-[12px] text-white/90 tracking-[0.08em] uppercase">
                2,400+ Accredited Facilities
              </span>
            </div>

            <h1 className="font-manrope font-black text-[clamp(2.4rem,6vw,4rem)] leading-[1.1] tracking-[-0.03em] text-white mb-6">
              Find Hospitals<br />
              <span className="text-blue-300">Based on Your Needs</span>
            </h1>

            <p className="font-inter text-[18px] leading-[1.7] text-white/75 mb-10 max-w-[520px]">
              Search treatments, location, and insurance instantly. Precision care designed around your life — with real-time availability updates.
            </p>

            <div className="flex flex-wrap gap-3.5">
              <a href="#find"
                className="font-manrope font-bold text-[15px] text-primary no-underline px-8 py-3.5 rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] flex items-center gap-2 transition-transform duration-300 hover:-translate-y-0.5 active:translate-y-0"
              >
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                Search Now
              </a>
              <Link to="/add-hospital"
                className="font-manrope font-bold text-[15px] text-white no-underline px-8 py-3.5 rounded-full bg-white/12 backdrop-blur-md border-[1.5px solid rgba(255,255,255,0.25)] transition-colors duration-300 hover:bg-white/22"
              >
                List Your Hospital
              </Link>
            </div>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap gap-0 mt-16 bg-white/[0.06] backdrop-blur-[16px] border border-white/[0.12] rounded-[20px] overflow-hidden w-fit">
            {STATS.map(({ value, label, icon }, i) => (
              <div key={label} className={`px-9 py-5 text-center ${i < STATS.length - 1 ? 'border-r border-white/10' : 'border-none'}`}>
                <div className="text-[20px] mb-1.5">{icon}</div>
                <div className="font-manrope font-black text-[22px] text-white tracking-[-0.02em]">{value}</div>
                <div className="font-inter text-[11px] text-white/50 uppercase tracking-[0.08em] mt-0.5">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEARCH FORM (overlaps hero) ── */}
      <section id="find" className="max-w-[1280px] -mt-[60px] mx-auto px-8 relative z-10">
        <SearchForm filters={filters} setFilters={setFilters} onSearch={handleSearch} />
      </section>

      {/* ── RESULTS ── */}
      <section className="bg-slate-100 py-[60px]">
        <div className="max-w-[1280px] mx-auto px-8">
        {/* Section header */}
        <div className="flex items-end justify-between mb-9 flex-wrap gap-3">
          <div>
            <p className="font-inter text-[12px] font-bold text-primary tracking-[0.1em] uppercase mb-2">
              {hasSearched ? '— Search Results' : '— Recommended Facilities'}
            </p>
            <h2 className="font-manrope font-extrabold text-[28px] text-[#0f172a] tracking-[-0.02em]">
              {hasSearched ? `Found ${results.length} Hospital${results.length !== 1 ? 's' : ''}` : 'Top Hospitals Near You'}
            </h2>
            <p className="font-inter text-[14px] text-text-muted mt-1.5">
              {hasSearched ? 'Showing results matching your search criteria' : 'Showing results based on your current filters and proximity'}
            </p>
          </div>
          {hasSearched && results.length > 0 && (
            <div className="px-[18px] py-2 rounded-full bg-blue-50 border border-blue-200 font-manrope font-extrabold text-[13px] text-blue-900">
              ✓ {results.length} Matched
            </div>
          )}
        </div>

        {/* Empty state */}
        {results.length === 0 ? (
          <div className="text-center py-20 px-6 bg-white rounded-[24px] shadow-[0_24px_56px_rgba(0,0,0,0.14),0_1px_12px_rgba(0,0,0,0.08)] border-[2px] border-slate-200">
            <div className="w-20 h-20 rounded-full mx-auto mb-6 bg-gradient-to-br from-blue-50 to-emerald-50 flex items-center justify-center text-[36px]">🔍</div>
            <h3 className="font-manrope font-extrabold text-[22px] text-[#0f172a] mb-2.5">No Hospitals Found</h3>
            <p className="font-inter text-[15px] text-text-muted">Try adjusting your filters to see more results.</p>
          </div>
        ) : (
          <div className="grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-6">
            {results.map(h => <HospitalCard key={h.id} hospital={h} />)}
          </div>
        )}
      </div>
    </section>

      {/* ── TRUST BADGES ── */}
      <section className="bg-white py-16 border-y border-slate-100">
        <div className="max-w-[1280px] mx-auto px-8 text-center">
          <p className="font-inter text-[12px] font-bold text-slate-400 tracking-[0.12em] uppercase mb-10">
            Trusted by patients across Tamil Nadu
          </p>
          <div className="flex flex-wrap justify-center gap-8">
            {[
              { icon: '🔒', title: 'HIPAA Compliant', sub: 'Data fully encrypted' },
              { icon: '⭐', title: '4.9/5 Rating', sub: 'From 12,000+ patients' },
              { icon: '🏥', title: '2,400+ Hospitals', sub: 'Across Tamil Nadu' },
              { icon: '⚡', title: 'Real-time Updates', sub: 'Live availability data' },
            ].map(({ icon, title, sub }) => (
              <div key={title} className="flex items-center gap-3.5 px-6 py-4 rounded-2xl bg-surface border border-slate-200">
                <span className="text-[28px]">{icon}</span>
                <div className="text-left">
                  <div className="font-manrope font-bold text-sm text-[#0f172a]">{title}</div>
                  <div className="font-inter text-[12px] text-text-muted">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="max-w-[1280px] mx-auto px-8 py-20">
        <div className="bg-[linear-gradient(135deg,#0a1628_0%,#0057b8_100%)] rounded-[28px] px-14 py-[60px] flex flex-wrap items-center justify-between gap-8 shadow-[0_24px_60px_rgba(0,87,184,0.28)] relative overflow-hidden group">
          {/* BG decoration */}
          <div className="absolute -top-10 -right-10 w-[300px] h-[300px] rounded-full bg-blue-500/15 blur-[60px] pointer-events-none" />
          <div className="relative">
            <p className="font-inter text-[12px] font-bold text-blue-300 tracking-[0.1em] uppercase mb-3">
              Healthcare Providers
            </p>
            <h2 className="font-manrope font-black text-[clamp(1.6rem,3vw,2.4rem)] text-white tracking-[-0.02em] mb-3.5">
              Are you a healthcare provider?
            </h2>
            <p className="font-inter text-[16px] text-white/70 max-w-[480px] leading-[1.6]">
              Join the FindMytreatment network and connect with thousands of patients looking for your specialized care and insurance coverage.
            </p>
          </div>
          <Link to="/add-hospital"
            className="flex-shrink-0 font-manrope font-extrabold text-[15px] text-primary no-underline px-9 py-4 rounded-full bg-white shadow-[0_8px_24px_rgba(0,0,0,0.25)] flex items-center gap-2 whitespace-nowrap relative transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(0,0,0,0.3)] active:translate-y-0"
          >
            Register Your Facility
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  );
}
