import { useState } from 'react';
import { Heart, Star, MapPin } from 'lucide-react';
import type { Destination } from '../data/destinations';

interface DestinationCardProps {
  destination: Destination;
  liked: boolean;
  onLike: (id: string) => void;
}

export default function DestinationCard({ destination, liked, onLike }: DestinationCardProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  const handleLike = () => {
    setIsAnimating(true);
    onLike(destination.id);
    setTimeout(() => setIsAnimating(false), 350);
  };

  return (
    <article className="group relative rounded-2xl overflow-hidden cursor-pointer
      bg-white dark:bg-slate-800/50 shadow-md hover:shadow-2xl
      border border-slate-200/60 dark:border-white/5
      transition-all duration-300 hover:-translate-y-1">

      {/* Image */}
      <div className="relative h-52 overflow-hidden bg-slate-200 dark:bg-slate-700">
        <img
          src={destination.image}
          alt={destination.name}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700
            group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        <div className="absolute inset-0 bg-card-gradient" />

        {/* Tag badge */}
        {destination.tag && (
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold
            bg-white/20 backdrop-blur-md border border-white/30 text-white">
            {destination.tag}
          </span>
        )}

        {/* Price badge */}
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full
          bg-slate-900/70 backdrop-blur-md border border-white/10">
          <span className="text-white text-xs font-bold">
            {destination.currency}{destination.pricePerNight}
            <span className="font-normal opacity-80"> /night</span>
          </span>
        </div>

        {/* Like button */}
        <button
          onClick={handleLike}
          aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute bottom-3 right-3 w-8 h-8 rounded-full flex items-center justify-center
            bg-white/20 backdrop-blur-md border border-white/30
            hover:bg-white/35 transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${isAnimating ? 'animate-heart-pop' : ''}
              ${liked ? 'text-rose-400 fill-rose-400' : 'text-white'}`}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-semibold text-slate-900 dark:text-white text-base leading-tight">
            {destination.name}
          </h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              {destination.rating.toFixed(1)}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <MapPin className="w-3 h-3 text-slate-400 dark:text-slate-500" />
          <span className="text-xs text-slate-500 dark:text-slate-400">{destination.country}</span>
          <span className="text-xs text-slate-400 dark:text-slate-600 ml-1">
            · {destination.reviews.toLocaleString()} reviews
          </span>
        </div>
      </div>
    </article>
  );
}
