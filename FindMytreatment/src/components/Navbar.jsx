import { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Home', to: '/' },
    { label: 'Find Hospital', to: '/#find' },
    { label: 'Add Hospital', to: '/add-hospital' },
  ];

  return (
    <nav
      className={`sticky top-0 z-[100] transition-all duration-300 ease-in-out backdrop-blur-[20px] border-b border-primary/8 ${
        scrolled ? 'bg-white/92 shadow-[0_4px_24px_rgba(0,87,184,0.10)]' : 'bg-white/80 shadow-none'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-8 flex items-center justify-between h-[68px]">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-[10px] no-underline group">
          <div className="w-[38px] h-[38px] rounded-xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center shadow-[0_4px_12px_rgba(0,87,184,0.35)] transition-transform duration-300 group-hover:scale-105">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <span className="font-manrope font-extrabold text-[18px] text-[#0f172a] tracking-tight">
            Find<span className="text-primary font-black">My</span>treatment
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-9">
          {navLinks.map(({ label, to }) => (
            <NavLink
              key={label}
              to={to}
              className={({ isActive }) => 
                `font-inter font-semibold text-sm no-underline transition-colors duration-200 relative hover:text-primary ${
                  isActive ? 'text-primary' : 'text-slate-600'
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </div>

        {/* CTA buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/auth"
            className="font-inter font-semibold text-sm text-primary no-underline px-4 py-2 rounded-lg transition-colors duration-200 hover:bg-primary/5"
          >
            Sign In
          </Link>
          <Link
            to="/add-hospital"
            className="font-manrope font-bold text-[13px] text-white no-underline px-[22px] py-[10px] rounded-full bg-gradient-to-br from-primary to-primary-light shadow-[0_4px_14px_rgba(0,87,184,0.32)] tracking-[0.01em] transition-all duration-300 hover:-translate-y-[1px] hover:shadow-[0_8px_20px_rgba(0,87,184,0.40)] active:translate-y-0"
          >
            List Your Hospital
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden bg-transparent border-none cursor-pointer p-2 rounded-lg flex items-center justify-center"
          aria-label="Toggle menu"
        >
          <div className="w-[22px] flex flex-col gap-[5px]">
            <span className={`h-0.5 bg-[#0f172a] rounded-full transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : 'rotate-0 translate-y-0'}`} />
            <span className={`h-0.5 bg-[#0f172a] rounded-full transition-all duration-300 ${menuOpen ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`h-0.5 bg-[#0f172a] rounded-full transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : 'rotate-0 translate-y-0'}`} />
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-8 py-4 pb-6 flex flex-col gap-2">
          {navLinks.map(({ label, to }) => (
            <Link 
              key={label} 
              to={to} 
              onClick={() => setMenuOpen(false)}
              className="font-inter font-semibold text-[15px] text-slate-700 no-underline py-2.5 border-b border-slate-50 last:border-none"
            >
              {label}
            </Link>
          ))}
          <Link 
            to="/auth" 
            onClick={() => setMenuOpen(false)}
            className="font-manrope font-bold text-sm text-white no-underline text-center p-3 rounded-full bg-gradient-to-br from-primary to-primary-light mt-2 shadow-lg active:scale-95 transition-transform"
          >
            Sign In / Register
          </Link>
        </div>
      )}
    </nav>
  );
}
