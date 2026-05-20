import { X, Map, Heart, Settings, LogOut, ChevronRight, Globe, Bell } from 'lucide-react';
import type { Destination } from '../data/destinations';

interface ProfileSidebarProps {
  open: boolean;
  onClose: () => void;
  likedIds: Set<string>;
  destinations: Destination[];
}

const trips = [
  { name: 'Santorini Escape', dates: 'Jun 12–18, 2025', status: 'Upcoming' },
  { name: 'Tokyo Adventure', dates: 'Mar 3–10, 2025', status: 'Completed' },
  { name: 'Paris Getaway', dates: 'Nov 5–9, 2024', status: 'Completed' },
];

export default function ProfileSidebar({ open, onClose, likedIds, destinations }: ProfileSidebarProps) {
  const liked = destinations.filter((d) => likedIds.has(d.id));

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div
          className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-[70] w-80 flex flex-col
          bg-white dark:bg-slate-900
          border-l border-slate-200 dark:border-white/5
          shadow-2xl transition-transform duration-300 ease-out
          ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-5
          border-b border-slate-200 dark:border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-400 to-sky-600
              flex items-center justify-center text-white font-bold text-sm">
              JD
            </div>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white text-sm">Jane Doe</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Premium Member</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center
              text-slate-400 hover:text-slate-600 dark:hover:text-slate-200
              hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-7">

          {/* My Trips */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Map className="w-4 h-4 text-sky-500" />
              <h3 className="font-semibold text-sm text-slate-900 dark:text-white">My Trips</h3>
            </div>
            <div className="space-y-2">
              {trips.map((trip) => (
                <div key={trip.name}
                  className="flex items-center justify-between p-3 rounded-xl
                    bg-slate-50 dark:bg-white/5
                    border border-slate-200/60 dark:border-white/5
                    hover:border-sky-300 dark:hover:border-sky-500/30 transition-colors cursor-pointer">
                  <div>
                    <p className="text-sm font-medium text-slate-800 dark:text-slate-200">{trip.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">{trip.dates}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium
                    ${trip.status === 'Upcoming'
                      ? 'bg-sky-100 dark:bg-sky-500/15 text-sky-600 dark:text-sky-400'
                      : 'bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400'
                    }`}>
                    {trip.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Favorites */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Heart className="w-4 h-4 text-rose-500" />
              <h3 className="font-semibold text-sm text-slate-900 dark:text-white">
                Favorites
                {liked.length > 0 && (
                  <span className="ml-2 text-xs px-1.5 py-0.5 rounded-full
                    bg-rose-100 dark:bg-rose-500/15 text-rose-500 dark:text-rose-400 font-bold">
                    {liked.length}
                  </span>
                )}
              </h3>
            </div>
            {liked.length === 0 ? (
              <p className="text-xs text-slate-400 dark:text-slate-500 py-2">
                No favorites yet — tap the heart on any destination.
              </p>
            ) : (
              <div className="space-y-2">
                {liked.map((dest) => (
                  <div key={dest.id}
                    className="flex items-center gap-3 p-2.5 rounded-xl
                      bg-slate-50 dark:bg-white/5
                      border border-slate-200/60 dark:border-white/5">
                    <img src={dest.image} alt={dest.name}
                      className="w-10 h-10 rounded-lg object-cover shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">
                        {dest.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-500">{dest.country}</p>
                    </div>
                    <span className="ml-auto text-xs font-semibold text-slate-700 dark:text-slate-300 shrink-0">
                      {dest.currency}{dest.pricePerNight}/n
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Settings links */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Settings className="w-4 h-4 text-slate-400" />
              <h3 className="font-semibold text-sm text-slate-900 dark:text-white">Settings</h3>
            </div>
            <div className="space-y-1">
              {[
                { icon: Globe, label: 'Language & Region' },
                { icon: Bell, label: 'Notifications' },
                { icon: Settings, label: 'Account Settings' },
              ].map(({ icon: Icon, label }) => (
                <button key={label}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl
                    text-sm text-slate-600 dark:text-slate-400
                    hover:bg-slate-50 dark:hover:bg-white/5
                    hover:text-slate-900 dark:hover:text-white
                    transition-colors">
                  <div className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4" />
                    {label}
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 opacity-40" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-slate-200 dark:border-white/5">
          <button className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl
            text-sm font-medium text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/10
            transition-colors">
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </aside>
    </>
  );
}
