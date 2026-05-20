import { Waves, Mountain, Building2, TreePine, LayoutGrid } from 'lucide-react';

const categoryIcons: Record<string, React.ReactNode> = {
  all: <LayoutGrid className="w-5 h-5" />,
  beaches: <Waves className="w-5 h-5" />,
  mountains: <Mountain className="w-5 h-5" />,
  cities: <Building2 className="w-5 h-5" />,
  cabins: <TreePine className="w-5 h-5" />,
};

const categories = [
  { id: 'all', label: 'All' },
  { id: 'beaches', label: 'Beaches' },
  { id: 'mountains', label: 'Mountains' },
  { id: 'cities', label: 'Cities' },
  { id: 'cabins', label: 'Cabins' },
];

interface CategoryFilterProps {
  active: string;
  onChange: (id: string) => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="py-6 border-b border-slate-200 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {categories.map((cat) => {
            const isActive = active === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onChange(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl shrink-0
                  text-sm font-medium transition-all duration-200
                  ${isActive
                    ? 'bg-sky-500 text-white shadow-md shadow-sky-500/25'
                    : 'bg-slate-100 dark:bg-white/5 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-white/10'
                  }`}
              >
                <span className={isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}>
                  {categoryIcons[cat.id]}
                </span>
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
