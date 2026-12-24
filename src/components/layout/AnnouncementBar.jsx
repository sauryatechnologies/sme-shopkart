
import { useState } from 'react';
import { X, Sparkles } from 'lucide-react';

function AnnouncementBar() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-blue-700 via-indigo-600 to-blue-700 px-4 py-2.5 text-white">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-2 pr-8 text-center">
        <Sparkles size={16} className="shrink-0 text-blue-200" />

        <p className="text-xs font-medium sm:text-sm">
          Welcome to SME ShopKart! Discover amazing products across all categories.
        </p>
      </div>

      <button
        type="button"
        onClick={() => setIsVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/80 transition hover:bg-white/20 hover:text-white"
      >
        <X size={16} />
      </button>
    </div>
  );
}

export default AnnouncementBar;
