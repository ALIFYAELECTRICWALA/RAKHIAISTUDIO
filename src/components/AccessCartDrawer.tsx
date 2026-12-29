import { FormEvent, useEffect, useState } from 'react';
import { Check, Trash2, X } from 'lucide-react';
import { VAULT_BUNDLE } from '../data/studioData';
import { ProductItem } from '../types';
import { CinematicImage } from './CinematicImage';

interface AccessCartDrawerProps {
  isOpen: boolean;
  items: ProductItem[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onUpgradeToVault: () => void;
  onClearCart: () => void;
}

export function AccessCartDrawer({
  isOpen,
  items,
  onClose,
  onRemoveItem,
  onUpgradeToVault,
  onClearCart,
}: AccessCartDrawerProps) {
  const [email, setEmail] = useState('');
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setCompleted(false);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const hasVault = items.some((i) => i.id === VAULT_BUNDLE.id);
  const subtotal = items.reduce((sum, item) => sum + item.price, 0);
  const suggestVault = !hasVault && subtotal > 180;

  const handleCheckout = (e: FormEvent) => {
    e.preventDefault();
    setCompleted(true);
    onClearCart();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Selected studio tools"
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-[#0369A1]">Studio Library</p>
            <h2 className="font-display text-xl text-slate-900">Your Access Selection</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#0369A1] hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {completed ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-sky-50 border border-[#0EA5E9]/40 flex items-center justify-center mx-auto text-[#0369A1]">
                <Check className="w-6 h-6" />
              </div>
              <h3 className="font-display text-2xl text-slate-900">Access Request Sent</h3>
              <p className="text-sm text-slate-600 max-w-xs mx-auto">
                We’ve queued your download link instructions for {email}. Our studio will share direct access shortly.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <p className="font-display text-xl text-slate-900">No tools selected</p>
              <p className="text-sm text-slate-500">
                Choose LUTs, prompt bibles, masterclasses, or templates to request studio access.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 pb-4 border-b border-slate-200 items-start"
                >
                  <CinematicImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    className="w-20 h-14 rounded-lg object-cover shrink-0 bg-slate-100"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-[#0369A1] font-medium">{item.categoryLabel}</p>
                    <h4 className="text-sm font-semibold text-slate-900 truncate">{item.title}</h4>
                    <p className="text-sm font-semibold text-[#1E3A8A] tabular-nums mt-0.5">
                      ${item.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Remove ${item.title}`}
                    className="p-2 text-slate-400 hover:text-red-600 transition-colors shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}

              {suggestVault && (
                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-sky-200 space-y-2">
                  <p className="text-xs font-semibold text-[#0369A1]">Bundle Option</p>
                  <p className="text-sm text-slate-700">
                    Upgrade to The Complete Filmmaker’s Vault ($349) to unlock all 6 tools and lifetime updates.
                  </p>
                  <button
                    type="button"
                    onClick={onUpgradeToVault}
                    className="text-xs font-semibold text-[#0369A1] hover:text-[#1E3A8A] underline underline-offset-4"
                  >
                    Switch to All-Access Pass
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {!completed && items.length > 0 && (
          <form onSubmit={handleCheckout} className="px-6 py-5 border-t border-slate-200 bg-[#F8FAFC] space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Total</span>
              <span className="font-display text-2xl font-semibold text-[#1E3A8A] tabular-nums">
                ${subtotal}
              </span>
            </div>
            <div>
              <label htmlFor="access-email" className="block text-xs font-medium text-slate-700 mb-1">
                Delivery Email
              </label>
              <input
                id="access-email"
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@studio.com"
                className="w-full bg-white border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0369A1]"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-semibold transition-colors shadow-sm"
            >
              Request Instant Access
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
