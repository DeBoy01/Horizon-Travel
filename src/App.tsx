import { useState, useCallback, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryFilter from './components/CategoryFilter';
import DiscoveryGrid from './components/DiscoveryGrid';
import ExperienceSlider from './components/ExperienceSlider';
import ProfileSidebar from './components/ProfileSidebar';
import Toast from './components/Toast';
import { destinations, experiences } from './data/destinations';

export default function App() {
  const [dark, setDark] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<{ visible: boolean; message: string }>({
    visible: false,
    message: '',
  });

  // Sync dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const handleLike = useCallback((id: string) => {
    setLikedIds((prev) => {
      const next = new Set(prev);
      const added = !next.has(id);
      if (added) {
        next.add(id);
      } else {
        next.delete(id);
      }
      const dest = destinations.find((d) => d.id === id);
      if (dest) {
        setToast({
          visible: true,
          message: added
            ? `${dest.name} added to favorites!`
            : `${dest.name} removed from favorites`,
        });
      }
      return next;
    });
  }, []);

  const closeToast = useCallback(() => {
    setToast((t) => ({ ...t, visible: false }));
  }, []);

  const filtered =
    activeCategory === 'all'
      ? destinations
      : destinations.filter((d) => d.category === activeCategory);

  return (
    <div className={`min-h-screen transition-colors duration-300
      bg-white dark:bg-slate-900 text-slate-900 dark:text-white`}>

      <Navbar
        dark={dark}
        onToggleTheme={() => setDark((d) => !d)}
        onOpenSidebar={() => setSidebarOpen(true)}
      />

      <main>
        <Hero />

        <div className="bg-white dark:bg-slate-900 transition-colors duration-300">
          <CategoryFilter
            active={activeCategory}
            onChange={setActiveCategory}
          />

          <DiscoveryGrid
            destinations={filtered}
            likedIds={likedIds}
            onLike={handleLike}
          />

          <ExperienceSlider experiences={experiences} />

          <Footer />
        </div>
      </main>

      <ProfileSidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        likedIds={likedIds}
        destinations={destinations}
      />

      <Toast
        message={toast.message}
        visible={toast.visible}
        onClose={closeToast}
      />
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-white/5 mt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10">
          {[
            {
              heading: 'Discover',
              links: ['Destinations', 'Experiences', 'Guides', 'Trending'],
            },
            {
              heading: 'Company',
              links: ['About Us', 'Careers', 'Press', 'Blog'],
            },
            {
              heading: 'Support',
              links: ['Help Center', 'Contact', 'Cancellation Policy', 'Safety'],
            },
            {
              heading: 'Legal',
              links: ['Privacy', 'Terms', 'Cookie Policy', 'Accessibility'],
            },
          ].map((col) => (
            <div key={col.heading}>
              <h4 className="font-semibold text-slate-900 dark:text-white text-sm mb-3">
                {col.heading}
              </h4>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-slate-500 dark:text-slate-500
                      hover:text-slate-900 dark:hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4
          pt-8 border-t border-slate-200 dark:border-white/5">
          <div className="flex items-center gap-2">
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M3 22 Q16 8 29 22" stroke="currentColor"
                strokeWidth="2" strokeLinecap="round" fill="none"
                className="text-slate-300 dark:text-slate-600" />
              <circle cx="16" cy="15" r="5" fill="currentColor"
                className="text-sky-500" />
            </svg>
            <span className="font-display font-bold text-slate-900 dark:text-white">Horizon</span>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-600">
            &copy; {new Date().getFullYear()} Horizon Travel, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
