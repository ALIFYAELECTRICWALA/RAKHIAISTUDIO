import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { StoredInquiry } from '../types';

interface InquiryModalProps {
  isOpen: boolean;
  serviceTitle: string;
  defaultServiceValue?: string;
  onClose: () => void;
  onSubmitInquiry: (inquiry: Omit<StoredInquiry, 'id' | 'createdAt'>) => void;
}

export function InquiryModal({
  isOpen,
  serviceTitle,
  defaultServiceValue = 'AI Filmmaking',
  onClose,
  onSubmitInquiry,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [scope, setScope] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitInquiry({
      name: name.trim(),
      email: email.trim(),
      company: '',
      service: defaultServiceValue,
      budget: 'To be discussed',
      brief: scope.trim() || `Inquiry regarding ${serviceTitle}`,
    });
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setName('');
    setEmail('');
    setScope('');
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="bg-white border border-slate-200 shadow-2xl rounded-xl max-w-xl w-full p-6 md:p-8 relative">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#0369A1] hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <>
            <p className="text-xs font-semibold tracking-wider text-[#0369A1] mb-2">
              Private Screening &amp; Inquiry
            </p>
            <h3 id="inquiry-modal-title" className="font-display text-2xl text-slate-900 mb-2 pr-8">
              {serviceTitle}
            </h3>
            <p className="text-sm text-slate-600 mb-6">
              Share your project brief or request access to our private screening room for this discipline.
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="modal-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Name or Production Company
                </label>
                <input
                  id="modal-name"
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Elena Vance · Maison Lumière"
                  className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0369A1] focus:ring-1 focus:ring-[#0369A1]"
                />
              </div>

              <div>
                <label htmlFor="modal-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Email Address
                </label>
                <input
                  id="modal-email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@maisonlumiere.com"
                  className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0369A1] focus:ring-1 focus:ring-[#0369A1]"
                />
              </div>

              <div>
                <label htmlFor="modal-scope" className="block text-xs font-medium text-slate-700 mb-1.5">
                  Project Scope or Timeline
                </label>
                <textarea
                  id="modal-scope"
                  rows={3}
                  value={scope}
                  onChange={(e) => setScope(e.target.value)}
                  placeholder="Share deliverables, target launch window, or screening request..."
                  className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-[#0369A1] focus:ring-1 focus:ring-[#0369A1]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="border border-slate-200 text-slate-700 hover:bg-slate-50 text-sm font-medium px-5 py-2.5 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors shadow-sm"
                >
                  Send Request
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-sky-50 border border-[#0EA5E9]/40 flex items-center justify-center mx-auto text-[#0369A1]">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl text-slate-900">Request Received</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Thank you, {name}. Your request for {serviceTitle} has been saved and our executive producer will follow up at {email} within 24 hours.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-semibold px-6 py-2.5 rounded-lg transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
