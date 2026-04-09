import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const SectionCard = ({ icon, title, subtitle, children }) => (
  <div className="bg-white rounded-[22px] px-10 py-9 shadow-[0_24px_56px_rgba(0,0,0,0.12),0_1px_12px_rgba(0,0,0,0.06)] border-[2px] border-slate-200">
    <div className="flex items-center gap-3.5 mb-7">
      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#eff6ff] to-[#dbeafe] flex items-center justify-center text-[22px]">{icon}</div>
      <div>
        <h2 className="font-manrope font-extrabold text-[18px] text-[#0f172a] mb-0.5">{title}</h2>
        {subtitle && <p className="font-inter text-[13px] text-text-muted">{subtitle}</p>}
      </div>
    </div>
    {children}
  </div>
);

export default function AddHospital() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', location: '', phone: '', treatments: '', insuranceName: '', insurancePhone: '', image: '' });
  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = e => { e.preventDefault(); alert('Hospital submitted successfully! (UI only)'); navigate('/'); };

  return (
    <div className="max-w-[900px] mx-auto px-8 pt-12 pb-20">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 font-inter text-[13px] text-slate-400 mb-9 transition-all">
        <Link to="/" className="text-primary no-underline font-semibold hover:text-primary-dark hover:underline">Home</Link>
        <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-slate-600 font-semibold uppercase tracking-wider text-[11px]">Add Hospital</span>
      </div>

      {/* Header */}
      <div className="mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-br from-[#eff6ff] to-[#dbeafe] border border-blue-300 mb-[18px]">
          <svg width="13" height="13" fill="none" viewBox="0 0 24 24" stroke="#0057b8" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          <span className="font-manrope font-bold text-[12px] text-[#1e40af] tracking-wider uppercase">
            Healthcare Provider Portal
          </span>
        </div>
        <h1 className="font-manrope font-black text-[clamp(1.8rem,4vw,2.8rem)] text-[#0f172a] tracking-tighter mb-3.5 leading-tight">
          Register a New<br />
          <span className="text-primary">Healthcare Facility</span>
        </h1>
        <p className="font-inter text-base text-text-muted max-w-[500px] leading-[1.7]">
          Expand our network of care. Provide accurate details to help patients find the specialized treatment they need efficiently.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Core Details */}
        <SectionCard icon="🏥" title="Core Details" subtitle="Basic information about your facility">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="md:col-span-2">
              <label className="block font-manrope font-bold text-[11px] tracking-wider uppercase text-[#334155] mb-2">Hospital Name <span className="text-red-500">*</span></label>
              <input type="text" name="name" value={form.name} onChange={handleChange}
                placeholder="e.g., Apollo Hospitals Chennai" className="input-base"
                required />
            </div>

            <div>
              <label className="block font-manrope font-bold text-[11px] tracking-wider uppercase text-[#334155] mb-2">Location / City <span className="text-red-500">*</span></label>
              <div className="relative">
                <select name="location" value={form.location} onChange={handleChange}
                  className="input-base appearance-none cursor-pointer pr-10"
                  required>
                  <option value="">Select a city</option>
                  {['Chennai', 'Coimbatore', 'Madurai', 'Trichy'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="#64748b" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            <div>
              <label className="block font-manrope font-bold text-[11px] tracking-wider uppercase text-[#334155] mb-2">Phone Number <span className="text-red-500">*</span></label>
              <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                placeholder="+91 44 1234 5678" className="input-base"
                required />
            </div>

            <div className="md:col-span-2">
              <label className="block font-manrope font-bold text-[11px] tracking-wider uppercase text-[#334155] mb-2">
                Treatments / Specializations <span className="text-red-500">*</span>
                <span className="font-normal text-[11px] text-slate-400 normal-case tracking-normal ml-1.5">
                  (comma separated)
                </span>
              </label>
              <textarea name="treatments" value={form.treatments} onChange={handleChange}
                placeholder="emergency care, cardiac surgery, neurology, orthopedics..."
                className="input-base min-h-[90px] resize-y leading-[1.6]"
                required />
            </div>

            <div className="md:col-span-2">
              <label className="block font-manrope font-bold text-[11px] tracking-wider uppercase text-[#334155] mb-2">Hospital Image URL <span className="text-slate-400 font-normal normal-case tracking-normal">(optional)</span></label>
              <input type="url" name="image" value={form.image} onChange={handleChange}
                placeholder="https://example.com/hospital-photo.jpg" className="input-base" />
            </div>
          </div>
        </SectionCard>

        {/* Insurance Coverage */}
        <SectionCard icon="🛡️" title="Insurance Coverage" subtitle="Add at least one primary insurance partner">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block font-manrope font-bold text-[11px] tracking-wider uppercase text-[#334155] mb-2">Insurance Company Name</label>
              <input type="text" name="insuranceName" value={form.insuranceName} onChange={handleChange}
                placeholder="e.g., Star Health" className="input-base" />
            </div>
            <div>
              <label className="block font-manrope font-bold text-[11px] tracking-wider uppercase text-[#334155] mb-2">Insurance Helpline Number</label>
              <input type="tel" name="insurancePhone" value={form.insurancePhone} onChange={handleChange}
                placeholder="1800-425-2255" className="input-base" />
            </div>
          </div>
        </SectionCard>

        {/* Submit bar */}
        <div className="bg-white rounded-[22px] px-9 py-6 flex flex-wrap items-center justify-between gap-4 shadow-[0_24px_56px_rgba(0,0,0,0.12),0_1px_12px_rgba(0,0,0,0.06)] border-[2px] border-slate-200">
          <p className="font-inter text-[13px] text-slate-400 max-w-[420px] leading-[1.6]">
            🔒 By submitting this form, you certify that the information provided is accurate and authorized by the facility administration.
          </p>
          <div className="flex gap-3 flex-shrink-0">
            <Link to="/"
              className="font-inter font-semibold text-sm text-text-muted no-underline px-6 py-3 rounded-full bg-slate-100 border-none transition-all duration-200 hover:bg-slate-200 active:scale-95">
              Cancel
            </Link>
            <button type="submit" className="btn-primary flex items-center gap-2 px-7 py-3 transition-all duration-300 active:scale-95">
              Submit Facility
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
