import DestinationCard from './DestinationCard';
import type { Destination } from '../data/destinations';

interface DiscoveryGridProps {
  destinations: Destination[];
  likedIds: Set<string>;
  onLike: (id: string) => void;
}

export default function DiscoveryGrid({ destinations, likedIds, onLike }: DiscoveryGridProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
            Discover Your Next Stay
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1.5 text-sm">
            {destinations.length} destinations curated for you
          </p>
        </div>
        <button className="text-sm font-medium text-sky-500 hover:text-sky-600 dark:hover:text-sky-400
          transition-colors hidden sm:block">
          View all
        </button>
      </div>

      {destinations.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              liked={likedIds.has(destination.id)}
              onLike={onLike}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-slate-400 dark:text-slate-500 text-lg">
            No destinations in this category yet.
          </p>
        </div>
      )}
    </section>
  );
}
