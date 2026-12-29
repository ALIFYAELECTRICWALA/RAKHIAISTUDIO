import { useState } from 'react';
import { Menu, Play, ShoppingBag, X } from 'lucide-react';
import { PageRoute } from '../types';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onWatchReel: () => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS: Array<{ route: PageRoute; label: string }> = [
  { route: 'home', label: 'Home' },
  { route: 'work', label: 'Work' },
  { route: 'services', label: 'Services' },
  { route: 'products', label: 'Products' },
  { route: 'contact', label: 'Contact' },
];

export function Header({
  activeRoute,
  onNavigate,
  onWatchReel,
  cartCount,
  onOpenCart,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="flex justify-between items-center gap-8 w-full max-w-7xl mx-auto px-5 md:px-10 h-18">
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 hover:text-[#0369A1] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] rounded-sm"
        >
          MY CREATIVE WORLD
        </button>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`text-sm font-medium pb-1 transition-colors whitespace-nowrap shrink-0 border-b-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] ${
                  isActive
                    ? 'text-[#0369A1] border-[#0369A1]'
                    : 'text-slate-600 border-transparent hover:text-[#0369A1]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          {cartCount > 0 && (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open selected tools (${cartCount})`}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:border-[#0369A1] hover:text-[#0369A1] transition-colors whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="ml-0.5 text-xs font-semibold tabular-nums">{cartCount}</span>
            </button>
          )}
          <button
            type="button"
            onClick={onWatchReel}
            className="hidden sm:inline-flex items-center gap-2 text-white text-xs font-semibold tracking-wide px-5 py-2.5 rounded-lg bg-[#0369A1] hover:bg-[#075985] transition-colors shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0369A1] focus-visible:ring-offset-2"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            <span>Watch Reel</span>
          </button>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-900 hover:bg-slate-100 transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#F8FAFC] border-t border-slate-200 px-5 pb-6 pt-3 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`text-left text-sm font-medium py-3 px-2 rounded-lg transition-colors ${
                  isActive ? 'text-[#0369A1] bg-sky-50' : 'text-slate-700 hover:text-[#0369A1]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onWatchReel();
            }}
            className="mt-2 inline-flex items-center justify-center gap-2 text-white text-sm font-semibold px-5 py-3 rounded-lg bg-[#0369A1] hover:bg-[#075985] transition-colors"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Watch Reel</span>
          </button>
        </div>
      )}
    </header>
  );
}
