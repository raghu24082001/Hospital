import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Auth() {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ email: '', password: '', name: '', confirmPassword: '' });

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  const handleSubmit = e => { e.preventDefault(); alert(mode === 'login' ? 'Login submitted (UI only)' : 'Registration submitted (UI only)'); };

  return (
    <div className="min-h-[90vh] flex">
      {/* Left decorative panel */}
      <div className="hidden lg:flex flex-1 flex-col justify-between bg-[linear-gradient(150deg,#0a1628_0%,#0057b8_60%,#1d4ed8_100%)] px-16 py-14 relative overflow-hidden">
        {/* Blobs */}
        <div className="absolute top-[-60px] right-[-60px] w-[350px] h-[350px] rounded-full bg-blue-500/15 blur-[60px] pointer-events-none" />
        <div className="absolute bottom-[-60px] left-[-60px] w-[280px] h-[280px] rounded-full bg-emerald-500/10 blur-[50px] pointer-events-none" />
        {/* Grid dots */}
        <div className="absolute inset-0 [background-image:radial-gradient(rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

        {/* Logo */}
        <div className="relative">
          <Link to="/" className="flex items-center gap-[10px] no-underline">
            <div className="w-[38px] h-[38px] rounded-xl bg-white/15 backdrop-blur-md border border-white/20 flex items-center justify-center">
              <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="white" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className="font-manrope font-extrabold text-[18px] text-white">FindMytreatment</span>
          </Link>
        </div>

        {/* Copy */}
        <div className="relative">
          <h2 className="font-manrope font-black text-[clamp(2rem,3.5vw,3rem)] tracking-tighter text-white leading-[1.15] mb-[18px]">
            Precision in care<br />
            <span className="text-blue-300">starts here.</span>
          </h2>
          <p className="font-inter text-base text-white/65 leading-[1.7] max-w-[360px] mb-9">
            Join a community dedicated to connecting patients with world-class medical expertise effortlessly.
          </p>
          <div className="flex flex-col gap-3.5">
            {['Access 2,400+ verified hospitals', 'Filter by treatment & insurance', 'Real-time availability updates'].map(f => (
              <div key={f} className="flex items-center gap-3">
                <div className="w-[22px] h-[22px] rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center flex-shrink-0">
                  <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="#10b981" strokeWidth="3">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <span className="font-inter text-sm font-medium text-white/80">{f}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="relative font-inter text-[12px] text-white/30">
          © 2024 FindMytreatment. All rights reserved.
        </p>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-8 py-12 bg-surface">
        <div className="w-full max-w-[440px]">
          {/* Mode toggle */}
          <div className="flex bg-white rounded-2xl p-[5px] mb-8 shadow-sm border border-slate-200">
            {['login', 'register'].map(m => (
              <button key={m} onClick={() => setMode(m)}
                className={`flex-1 py-[11px] rounded-[10px] border-none cursor-pointer font-manrope font-bold text-sm capitalize transition-all duration-[0.25s] ${
                  mode === m 
                    ? 'bg-gradient-to-br from-primary to-primary-light text-white shadow-[0_4px_14px_rgba(0,87,184,0.35)]' 
                    : 'bg-transparent text-text-muted hover:text-slate-700'
                }`}>
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          {/* Card */}
          <div className="bg-white rounded-[24px] px-9 py-10 shadow-[0_24px_56px_rgba(0,0,0,0.14),0_1px_12px_rgba(0,0,0,0.08)] border-[2px] border-slate-200">
            <h1 className="font-manrope font-black text-[26px] text-[#0f172a] mb-1.5 tracking-tight">
              {mode === 'login' ? '👋 Welcome Back' : '🚀 Create Account'}
            </h1>
            <p className="font-inter text-sm text-text-muted mb-8 text-pretty">
              {mode === 'login' ? 'Enter your credentials to access your portal.' : 'Fill in the details below to get started.'}
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4.5">
              {mode === 'register' && (
                <div>
                  <label className="block font-manrope font-bold text-[12px] tracking-wider uppercase text-[#334155] mb-2">Full Name</label>
                  <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Dr. Jane Smith"
                    className="input-base" required />
                </div>
              )}
              <div>
                <label className="block font-manrope font-bold text-[12px] tracking-wider uppercase text-[#334155] mb-2">Email Address</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com"
                  className="input-base" required />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="font-manrope font-bold text-[12px] tracking-wider uppercase text-[#334155]">Password</label>
                  {mode === 'login' && <a href="#" className="font-inter text-[12px] text-primary no-underline font-bold hover:underline">Forgot password?</a>}
                </div>
                <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="••••••••"
                  className="input-base" required />
              </div>
              {mode === 'register' && (
                <div>
                  <label className="block font-manrope font-bold text-[12px] tracking-wider uppercase text-[#334155] mb-2">Confirm Password</label>
                  <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="••••••••"
                    className="input-base" required />
                </div>
              )}
              <button type="submit" className="btn-primary mt-2">
                {mode === 'login' ? '→ Sign In to Portal' : '→ Create My Account'}
              </button>
            </form>

            <p className="text-center font-inter text-sm text-text-muted mt-6">
              {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
              <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                className="font-inter font-bold text-sm text-primary bg-transparent border-none cursor-pointer hover:underline">
                {mode === 'login' ? 'Sign up for free' : 'Sign in'}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
