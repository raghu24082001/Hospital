import { useState } from 'react';
import InsuranceList from './InsuranceList';

const LOCATION_COLORS = {
  Chennai: { bg: 'bg-[#eff6ff]', text: 'text-[#1d4ed8]', dot: 'bg-[#3b82f6]', border: 'border-[#3b82f6]/30' },
  Coimbatore: { bg: 'bg-[#fdf4ff]', text: 'text-[#7c3aed]', dot: 'bg-[#a855f7]', border: 'border-[#a855f7]/30' },
  Madurai: { bg: 'bg-[#fff7ed]', text: 'text-[#c2410c]', dot: 'bg-[#f97316]', border: 'border-[#f97316]/30' },
  Trichy: { bg: 'bg-[#f0fdf4]', text: 'text-[#15803d]', dot: 'bg-[#22c55e]', border: 'border-[#22c55e]/30' },
};

const DEFAULT_LOC = { bg: 'bg-surface', text: 'text-primary', dot: 'bg-blue-400', border: 'border-blue-400/30' };

export default function HospitalCard({ hospital }) {
  const [showInsurance, setShowInsurance] = useState(false);
  const locClasses = LOCATION_COLORS[hospital.location] || DEFAULT_LOC;

  return (
    <div
      className="card-hover bg-white rounded-[22px] overflow-hidden shadow-[0_24px_56px_rgba(0,0,0,0.14),0_1px_12px_rgba(0,0,0,0.08)] flex flex-col border-[2px] border-slate-200"
    >
      {/* Image */}
      <div className="relative h-[200px] overflow-hidden bg-slate-100 group">
        <img
          src={hospital.image}
          alt={hospital.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
          onError={e => { e.target.src = 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=600&q=80'; }}
        />
        {/* Gradient overlay at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-black/55 to-transparent" />
        
        {/* Location badge */}
        <div className={`absolute top-3.5 left-3.5 flex items-center gap-[5px] px-3 py-[5px] rounded-full backdrop-blur-[8px] border ${locClasses.bg} ${locClasses.border}`}>
          <div className={`w-1.5 h-1.5 rounded-full ${locClasses.dot}`} />
          <span className={`font-manrope font-bold text-[11px] ${locClasses.text}`}>
            {hospital.location}
          </span>
        </div>

        {/* Insurance count badge */}
        <div className="absolute top-3.5 right-3.5 px-2.5 py-[5px] rounded-full bg-[#10b981]/15 backdrop-blur-[8px] border border-[#10b981]/30">
          <span className="font-manrope font-bold text-[11px] text-[#065f46]">
            🛡️ {hospital.insurance.length} Plans
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="px-[22px] py-5 flex flex-col flex-1 bg-white shadow-[inset_0_1px_0_rgba(0,0,0,0.05)]">
        {/* Name */}
        <h3 className="font-manrope font-extrabold text-base text-[#0f172a] mb-2.5 leading-[1.3]">
          {hospital.name}
        </h3>

        {/* Phone */}
        <a href={`tel:${hospital.phone}`} className="flex items-center gap-[7px] font-inter text-[13px] font-medium text-primary no-underline mb-3.5 px-3 py-[7px] rounded-lg bg-primary/5 w-fit transition-colors duration-200 hover:bg-primary/10">
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          {hospital.phone}
        </a>

        {/* Treatment chips */}
        <div className="flex flex-wrap gap-1.5 mb-[18px]">
          {hospital.treatments.slice(0, 3).map((t, i) => (
            <span key={i} className="px-2.5 py-1 rounded-md bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 font-inter text-[11px] font-bold text-blue-800 capitalize">{t}</span>
          ))}
          {hospital.treatments.length > 3 && (
            <span className="px-2.5 py-1 rounded-md bg-surface border border-border font-inter text-[11px] font-bold text-text-muted">+{hospital.treatments.length - 3} more</span>
          )}
        </div>

        {/* Insurance toggle */}
        <div className="mt-auto">
          <button
            onClick={() => setShowInsurance(p => !p)}
            className={`w-full flex items-center justify-between px-4 py-3 rounded-xl border-[1.5px] transition-all duration-200 font-inter text-[13px] font-semibold text-slate-700 cursor-pointer ${
              showInsurance ? 'bg-primary/5 border-primary/20' : 'bg-surface border-border hover:border-primary/30'
            }`}
          >
            <span className="flex items-center gap-[7px]">
              <span className="text-sm">🛡️</span>
              View Insurance Plans
            </span>
            <svg
              width="14" height="14" fill="none" viewBox="0 0 24 24"
              stroke="#0057b8" strokeWidth="2.5"
              className={`transition-transform duration-[0.25s] ease-in-out ${showInsurance ? 'rotate-180' : 'rotate-0'}`}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showInsurance && (
            <div className="animate-[fadeIn_0.2s_ease] pt-1">
              <InsuranceList insurance={hospital.insurance} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
