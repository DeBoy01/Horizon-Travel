import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Clock, DollarSign, ArrowRight } from 'lucide-react';
import type { Experience } from '../data/destinations';

interface ExperienceSliderProps {
  experiences: Experience[];
}

export default function ExperienceSlider({ experiences }: ExperienceSliderProps) {
  const constraintRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-14 bg-slate-50 dark:bg-slate-800/30
      border-y border-slate-200 dark:border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-slate-900 dark:text-white">
              Trending Experiences
            </h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1.5 text-sm">
              Drag to explore — unforgettable journeys await
            </p>
          </div>
          <button className="flex items-center gap-1 text-sm font-medium text-sky-500
            hover:text-sky-600 dark:hover:text-sky-400 transition-colors hidden sm:flex">
            See all <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Drag container */}
      <div ref={constraintRef} className="overflow-hidden">
        <motion.div
          drag="x"
          dragConstraints={constraintRef}
          dragElastic={0.1}
          dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
          className="flex gap-4 px-4 sm:px-6 cursor-grab active:cursor-grabbing select-none"
          style={{ width: 'max-content' }}
          whileTap={{ cursor: 'grabbing' }}
        >
          {experiences.map((exp, index) => (
            <motion.article
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="relative w-64 sm:w-72 shrink-0 rounded-2xl overflow-hidden
                bg-white dark:bg-slate-800 shadow-lg
                border border-slate-200/60 dark:border-white/5
                hover:shadow-xl transition-shadow"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden bg-slate-200 dark:bg-slate-700">
                <img
                  src={exp.image}
                  alt={exp.title}
                  draggable={false}
                  className="w-full h-full object-cover pointer-events-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-semibold text-white text-base leading-tight">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-white/75 mt-0.5">{exp.location}</p>
                </div>
              </div>

              {/* Details */}
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
                  <Clock className="w-3.5 h-3.5" />
                  <span className="text-xs">{exp.duration}</span>
                </div>
                <div className="flex items-center gap-1 font-semibold text-slate-800 dark:text-white">
                  <DollarSign className="w-3.5 h-3.5 text-sky-500" />
                  <span className="text-sm">{exp.price.toLocaleString()}</span>
                  <span className="text-xs font-normal text-slate-400 dark:text-slate-500">/ person</span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
