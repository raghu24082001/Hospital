export default function InsuranceList({ insurance }) {
  if (!insurance || insurance.length === 0) return (
    <p className="font-inter text-[13px] text-slate-400 italic">
      No insurance info available.
    </p>
  );

  return (
    <div className="mt-3 ">
      <p className="font-manrope font-bold text-[11px] tracking-wider uppercase text-text-muted mb-2.5">
        Accepted Insurance Plans
      </p>
      <div className="flex flex-col gap-1.5">
        {insurance.map((ins, i) => (
          <div key={i} className="flex items-center justify-between px-3.5 py-2.5 rounded-[10px] bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7] border border-[#bbf7d0]">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-secondary flex-shrink-0" />
              <span className="font-inter text-[12px] font-semibold text-emerald-900 leading-tight">
                {ins.name}
              </span>
            </div>
            <a href={`tel:${ins.phone}`} className="font-inter text-[11px] font-bold text-primary no-underline px-2 py-[3px] rounded-full bg-primary/8 hover:bg-primary/15 transition-colors">
              {ins.phone}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
