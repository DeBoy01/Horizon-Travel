import { useState } from 'react';
import { Search, MapPin, Calendar, Users } from 'lucide-react';

export default function Hero() {
  const [activeTab, setActiveTab] = useState<'stays' | 'experiences' | 'flights'>('stays');

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden pt-16">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/1591373/pexels-photo-1591373.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Hero background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/70 via-slate-900/50 to-slate-900/80
          dark:from-slate-950/80 dark:via-slate-900/60 dark:to-slate-900/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="animate-fade-up" style={{ animationDelay: '0.1s' }}>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium
            bg-sky-500/20 border border-sky-500/30 text-sky-300 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
            Discover the world's finest destinations
          </span>
        </div>

        <h1 className="animate-fade-up font-display font-bold text-white leading-tight mb-4"
          style={{ fontSize: 'clamp(2.25rem, 6vw, 4.5rem)', animationDelay: '0.2s' }}>
          Where will your
          <span className="block text-sky-400">horizon take you?</span>
        </h1>

        <p className="animate-fade-up text-slate-300 text-lg max-w-xl mx-auto mb-10"
          style={{ animationDelay: '0.3s' }}>
          Curated escapes for the discerning traveler. Find your perfect destination.
        </p>

        {/* Search card */}
        <div className="animate-fade-up" style={{ animationDelay: '0.4s' }}>
          {/* Tabs */}
          <div className="flex items-center justify-center gap-1 mb-3">
            {(['stays', 'experiences', 'flights'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-all
                  ${activeTab === tab
                    ? 'bg-white text-slate-900 shadow-md'
                    : 'text-white/70 hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="bg-white/10 dark:bg-white/5 backdrop-blur-xl
            border border-white/20 rounded-2xl p-2 shadow-2xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-slate-800
                hover:shadow-md transition-shadow group">
                <MapPin className="w-4 h-4 text-sky-500 shrink-0" />
                <div className="text-left min-w-0">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Where</p>
                  <input
                    type="text"
                    placeholder="Search destinations"
                    className="text-sm text-slate-700 dark:text-slate-200 bg-transparent
                      placeholder-slate-400 dark:placeholder-slate-500 w-full focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white dark:bg-slate-800
                hover:shadow-md transition-shadow">
                <Calendar className="w-4 h-4 text-sky-500 shrink-0" />
                <div className="text-left">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">When</p>
                  <p className="text-sm text-slate-400 dark:text-slate-500">Add dates</p>
                </div>
              </div>

              <div className="flex items-center gap-2 pl-4">
                <div className="flex items-center gap-3 flex-1">
                  <Users className="w-4 h-4 text-sky-500 shrink-0" />
                  <div className="text-left">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Guests</p>
                    <p className="text-sm text-slate-400 dark:text-slate-500">Add guests</p>
                  </div>
                </div>
                <button className="shrink-0 px-5 py-3 rounded-xl bg-sky-500 hover:bg-sky-600
                  text-white font-semibold text-sm transition-colors shadow-lg shadow-sky-500/30
                  flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  <span className="hidden sm:inline">Search</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="animate-fade-up flex items-center justify-center gap-8 mt-10"
          style={{ animationDelay: '0.5s' }}>
          {[
            { value: '10K+', label: 'Destinations' },
            { value: '4.9★', label: 'Avg Rating' },
            { value: '500K+', label: 'Happy Travelers' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display font-bold text-white text-xl">{stat.value}</p>
              <p className="text-xs text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
