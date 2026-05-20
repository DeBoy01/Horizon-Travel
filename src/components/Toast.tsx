import { useEffect, useState } from 'react';
import { Heart, X } from 'lucide-react';

interface ToastProps {
  message: string;
  visible: boolean;
  onClose: () => void;
}

export default function Toast({ message, visible, onClose }: ToastProps) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (visible) {
      setLeaving(false);
      const timer = setTimeout(() => {
        setLeaving(true);
        setTimeout(onClose, 300);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [visible, onClose]);

  if (!visible && !leaving) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100]">
      <div
        className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl
          bg-slate-900 dark:bg-slate-800 border border-white/10
          ${leaving ? 'animate-toast-out' : 'animate-toast-in'}`}
      >
        <span className="flex items-center justify-center w-7 h-7 rounded-full bg-rose-500/20">
          <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
        </span>
        <span className="text-sm font-medium text-white">{message}</span>
        <button
          onClick={() => { setLeaving(true); setTimeout(onClose, 300); }}
          className="ml-1 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
