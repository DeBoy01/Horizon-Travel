import { Sun, Moon, Search, User } from 'lucide-react';

interface NavbarProps {
  dark: boolean;
  onToggleTheme: () => void;
  onOpenSidebar: () => void;
}

export default function Navbar({ dark, onToggleTheme, onOpenSidebar }: NavbarProps) {
  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16">
      <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl
        border-b border-slate-200/60 dark:border-white/5" />

      <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">

        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 shrink-0">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <ellipse cx="16" cy="26" rx="13" ry="1.5" fill="currentColor"
              className="text-sky-500/20" />
            <path d="M3 22 Q16 8 29 22" stroke="currentColor"
              strokeWidth="2" strokeLinecap="round" fill="none"
              className="text-slate-300 dark:text-slate-600" />
            <circle cx="16" cy="15" r="5" fill="currentColor"
              className="text-sky-500" />
            {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
              <line
                key={angle}
                x1="16" y1="15"
                x2={16 + 9 * Math.cos((angle * Math.PI) / 180)}
                y2={15 + 9 * Math.sin((angle * Math.PI) / 180)}
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"
                className="text-sky-400/50"
              />
            ))}
          </svg>
          <span className="font-display font-bold text-lg tracking-tight
            text-slate-900 dark:text-white">
            Horizon
          </span>
        </a>

        {/* Center search (desktop) */}
        <div className="hidden md:flex flex-1 max-w-sm mx-auto">
          <div className="relative w-full">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4
              text-slate-400 dark:text-slate-500 pointer-events-none" />
            <input
              type="text"
              placeholder="Search destinations..."
              className="w-full pl-10 pr-4 py-2 rounded-full text-sm
                bg-slate-100 dark:bg-white/5
                border border-slate-200 dark:border-white/10
                text-slate-700 dark:text-slate-200
                placeholder-slate-400 dark:placeholder-slate-500
                focus:outline-none focus:ring-2 focus:ring-sky-500/50
                transition-all"
            />
          </div>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 rounded-full flex items-center justify-center
              bg-slate-100 dark:bg-white/5
              border border-slate-200 dark:border-white/10
              text-slate-600 dark:text-slate-300
              hover:bg-slate-200 dark:hover:bg-white/10
              transition-colors"
          >
            {dark
              ? <Sun className="w-4 h-4" />
              : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={onOpenSidebar}
            aria-label="Open profile"
            className="w-9 h-9 rounded-full flex items-center justify-center
              bg-sky-500 hover:bg-sky-600
              text-white transition-colors shadow-md shadow-sky-500/30"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
