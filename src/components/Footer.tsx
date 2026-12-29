import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onWatchReel: () => void;
}

export function Footer({ onNavigate, onWatchReel }: FooterProps) {
  return (
    <footer className="w-full bg-[#F8FAFC] border-t border-slate-200 mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-center w-full max-w-7xl mx-auto px-5 md:px-10 py-8 gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5 text-center sm:text-left">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="font-display text-base font-bold tracking-tight text-slate-900 hover:text-[#0369A1] transition-colors whitespace-nowrap"
          >
            MY CREATIVE WORLD
          </button>
          <span className="hidden sm:inline text-slate-300" aria-hidden="true">·</span>
          <p className="text-sm text-slate-600">
            © 2025 My Creative World Studio. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap justify-center items-center gap-6">
          <button
            type="button"
            onClick={onWatchReel}
            className="text-xs font-medium text-slate-600 hover:text-[#0369A1] transition-colors whitespace-nowrap"
          >
            Showreel
          </button>
          <button
            type="button"
            onClick={() => onNavigate('work')}
            className="text-xs font-medium text-slate-600 hover:text-[#0369A1] transition-colors whitespace-nowrap"
          >
            Portfolio
          </button>
          <button
            type="button"
            onClick={() => onNavigate('services')}
            className="text-xs font-medium text-slate-600 hover:text-[#0369A1] transition-colors whitespace-nowrap"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => onNavigate('products')}
            className="text-xs font-medium text-slate-600 hover:text-[#0369A1] transition-colors whitespace-nowrap"
          >
            Products
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="text-xs font-medium text-slate-600 hover:text-[#0369A1] transition-colors whitespace-nowrap"
          >
            Contact
          </button>
        </nav>
      </div>
    </footer>
  );
}
