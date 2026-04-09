import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#0a0f1e] text-[#e2e8f0] mt-20">
        <div className="max-w-[1280px] mx-auto px-8 py-16 pb-8">
          <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-[10px] mb-4">
                <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span className="font-manrope font-extrabold text-[17px] text-white">
                  FindMytreatment
                </span>
              </div>
              <p className="font-inter text-sm text-text-muted leading-[1.7] max-w-[240px]">
                Precision in care. Connecting patients with 2,400+ accredited medical facilities across Tamil Nadu.
              </p>
              {/* Social icons */}
              <div className="flex gap-[10px] mt-5">
                {['twitter', 'facebook', 'instagram'].map(s => (
                  <div key={s} className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center cursor-pointer border border-white/10 hover:bg-white/10 transition-colors">
                    <span className="text-sm">{s === 'twitter' ? '𝕏' : s === 'facebook' ? 'f' : '📷'}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-manrope font-bold text-[12px] text-[#94a3b8] tracking-widest uppercase mb-5">
                Quick Links
              </h4>
              <div className="flex flex-col gap-3">
                {['Privacy Policy', 'Terms of Service', 'Contact Support', 'Hospital Portal', 'About Us'].map(link => (
                  <a key={link} href="#" className="font-inter text-sm text-text-muted no-underline transition-colors duration-200 hover:text-[#93c5fd]">
                    {link}
                  </a>
                ))}
              </div>
            </div>

            {/* Security */}
            <div>
              <h4 className="font-manrope font-bold text-[12px] text-[#94a3b8] tracking-widest uppercase mb-5">
                Patient Security
              </h4>
              <p className="font-inter text-sm text-text-muted leading-[1.7] mb-5">
                Your data and medical history are encrypted with industry-leading protocols. Safety first, always.
              </p>
              <div className="flex flex-col gap-2.5">
                {[
                  { icon: '🔒', label: '256-bit SSL Encrypted' },
                  { icon: '✅', label: 'HIPAA Compliant' },
                  { icon: '🏥', label: '2,400+ Verified Hospitals' },
                ].map(({ icon, label }) => (
                  <div key={label} className="flex items-center gap-2">
                    <span className="text-sm">{icon}</span>
                    <span className="font-inter text-[12px] font-semibold text-secondary">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-7 flex flex-wrap items-center justify-between gap-3">
            <p className="font-inter text-[13px] text-[#334155]">
              © 2024 FindMytreatment. Precision in care.
            </p>
            <div className="flex gap-6">
              {['Privacy', 'Terms', 'Contact'].map(l => (
                <a key={l} href="#" className="font-inter text-[13px] text-[#475569] no-underline hover:text-[#93c5fd] transition-colors">
                  {l}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
