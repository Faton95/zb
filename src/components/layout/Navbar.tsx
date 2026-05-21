import { useState } from 'react';

const breadcrumbs: Record<string, string[]> = {
  dashboard: ['Home', 'Dashboard'],
  analytics: ['Home', 'Analytics'],
  models: ['Home', 'Models'],
  datasets: ['Home', 'Datasets'],
  reports: ['Home', 'Reports'],
  monitoring: ['Home', 'Monitoring'],
  settings: ['Home', 'Settings'],
  help: ['Home', 'Help'],
};

interface NavbarProps {
  activeItem: string;
}

export default function Navbar({ activeItem }: NavbarProps) {
  const [notifOpen, setNotifOpen] = useState(false);
  const crumbs = breadcrumbs[activeItem] ?? ['Home'];

  return (
    <header className="h-16 bg-[#0f1117] border-b border-white/[0.06] flex items-center gap-4 px-6 shrink-0">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-sm flex-1">
        {crumbs.map((crumb, i) => (
          <span key={crumb} className="flex items-center gap-1.5">
            {i > 0 && (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3 h-3 text-white/20">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            )}
            <span className={i === crumbs.length - 1 ? 'text-white/80 font-medium' : 'text-white/30'}>
              {crumb}
            </span>
          </span>
        ))}
      </div>

      {/* Search */}
      <div className="relative hidden md:block">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/30">
          <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Search..."
          className="w-56 bg-white/[0.04] border border-white/[0.08] rounded-lg pl-9 pr-4 py-2 text-sm text-white/70 placeholder-white/25 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition-all"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-white/20 bg-white/[0.06] px-1.5 py-0.5 rounded">
          ⌘K
        </span>
      </div>

      {/* Period selector */}
      <select className="bg-white/[0.04] border border-white/[0.08] text-white/60 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-indigo-500/50 cursor-pointer">
        <option value="7d">Last 7 days</option>
        <option value="30d" selected>Last 30 days</option>
        <option value="90d">Last 90 days</option>
        <option value="1y">Last year</option>
      </select>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className="relative w-9 h-9 flex items-center justify-center rounded-lg text-white/40 hover:text-white/80 hover:bg-white/[0.06] transition-all"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} className="w-5 h-5">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-[#0f1117]" />
        </button>

        {notifOpen && (
          <div className="absolute right-0 top-12 w-80 bg-[#1a1d27] border border-white/[0.08] rounded-xl shadow-2xl z-50 overflow-hidden">
            <div className="px-4 py-3 border-b border-white/[0.06] flex items-center justify-between">
              <span className="text-white/80 text-sm font-semibold">Notifications</span>
              <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full">3 new</span>
            </div>
            {[
              { title: 'Model accuracy dropped', desc: 'ASR-v3 Large WER increased to 6.1%', time: '5m ago', color: 'bg-red-500' },
              { title: 'New dataset uploaded', desc: '12,400 audio samples added', time: '1h ago', color: 'bg-green-500' },
              { title: 'Report ready', desc: 'Monthly analytics report is ready', time: '3h ago', color: 'bg-indigo-500' },
            ].map((n) => (
              <div key={n.title} className="flex items-start gap-3 px-4 py-3 hover:bg-white/[0.03] cursor-pointer transition-colors">
                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${n.color}`} />
                <div>
                  <p className="text-white/80 text-xs font-medium">{n.title}</p>
                  <p className="text-white/40 text-xs mt-0.5">{n.desc}</p>
                  <p className="text-white/20 text-[10px] mt-1">{n.time}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Divider */}
      <div className="w-px h-6 bg-white/[0.08]" />

      {/* User */}
      <div className="flex items-center gap-2.5 cursor-pointer group">
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center text-white text-xs font-bold">
          FA
        </div>
        <div className="hidden md:block">
          <p className="text-white/80 text-xs font-medium leading-tight">Fathull A.</p>
          <p className="text-white/30 text-[10px] leading-tight">Admin</p>
        </div>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-3.5 h-3.5 text-white/20 group-hover:text-white/50 transition-colors">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </div>
    </header>
  );
}
