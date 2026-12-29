import { FormEvent, useEffect, useState } from 'react';
import { Calendar, Check, Clock, X } from 'lucide-react';
import { STUDIO_CONTACT } from '../data/studioData';
import { StoredBooking } from '../types';

interface CallSchedulerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmBooking: (booking: Omit<StoredBooking, 'id' | 'createdAt'>) => void;
}

const DATE_OPTIONS = [
  'Tomorrow',
  'Wed, Jan 7',
  'Thu, Jan 8',
  'Fri, Jan 9',
];

const TIME_SLOTS = [
  '11:00 AM IST',
  '02:30 PM IST',
  '04:00 PM IST',
  '06:30 PM IST',
  '08:00 PM IST',
];

export function CallSchedulerModal({
  isOpen,
  onClose,
  onConfirmBooking,
}: CallSchedulerModalProps) {
  const [selectedDate, setSelectedDate] = useState(DATE_OPTIONS[0]);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[1]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('AI Brand Film');
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setConfirmed(false);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onConfirmBooking({
      name: name.trim(),
      email: email.trim(),
      topic,
      dateLabel: selectedDate,
      timeSlot: selectedTime,
    });
    setConfirmed(true);
  };

  const resetAndClose = () => {
    setConfirmed(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheduler-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) resetAndClose();
      }}
    >
      <div className="bg-white border border-slate-200 rounded-xl shadow-2xl max-w-lg w-full p-6 md:p-8 relative max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close scheduler"
          className="absolute top-5 right-5 w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-500 hover:text-[#0369A1] hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {!confirmed ? (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#0369A1] mb-1">
                15-Min Discovery Call
              </p>
              <h3 id="scheduler-modal-title" className="font-display text-2xl text-slate-900 pr-8">
                Consult with {STUDIO_CONTACT.founder}
              </h3>
            </div>

            <div>
              <p className="flex items-center gap-1.5 text-xs font-medium text-slate-700 mb-2">
                <Calendar className="w-3.5 h-3.5 text-[#0369A1]" />
                <span>Select a Date</span>
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {DATE_OPTIONS.map((date) => (
                  <button
                    key={date}
                    type="button"
                    onClick={() => setSelectedDate(date)}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap ${
                      selectedDate === date
                        ? 'bg-[#0369A1] border-[#0369A1] text-white'
                        : 'bg-[#F8FAFC] border-slate-200 text-slate-700 hover:border-[#0EA5E9]'
                    }`}
                  >
                    {date}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="flex items-center gap-1.5 text-xs font-medium text-slate-700 mb-2">
                <Clock className="w-3.5 h-3.5 text-[#0369A1]" />
                <span>Select a Time Slot</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {TIME_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedTime(slot)}
                    className={`px-3 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap tabular-nums ${
                      selectedTime === slot
                        ? 'bg-[#0369A1] border-[#0369A1] text-white'
                        : 'bg-[#F8FAFC] border-slate-200 text-slate-700 hover:border-[#0EA5E9]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="call-name" className="block text-xs font-medium text-slate-700 mb-1">
                  Your Name
                </label>
                <input
                  id="call-name"
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Elena Vance"
                  className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0369A1]"
                />
              </div>
              <div>
                <label htmlFor="call-email" className="block text-xs font-medium text-slate-700 mb-1">
                  Email
                </label>
                <input
                  id="call-email"
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="elena@brand.com"
                  className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0369A1]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="call-topic" className="block text-xs font-medium text-slate-700 mb-1">
                Discussion Topic
              </label>
              <select
                id="call-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full bg-[#F8FAFC] border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:border-[#0369A1]"
              >
                <option>AI Brand Film</option>
                <option>UGC Ad Campaign</option>
                <option>Custom Digital Products</option>
                <option>1-on-1 AI Filmmaking Training</option>
                <option>Micro Drama Series</option>
              </select>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={resetAndClose}
                className="px-4 py-2.5 text-sm font-medium text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-sm font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors shadow-sm"
              >
                Confirm Call
              </button>
            </div>
          </form>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-sky-50 border border-[#0EA5E9]/40 flex items-center justify-center mx-auto text-[#0369A1]">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl text-slate-900">Discovery Call Scheduled</h3>
            <p className="text-sm text-slate-600 max-w-sm mx-auto tabular-nums">
              {selectedDate} · {selectedTime}
              <br />
              Topic: {topic}
            </p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              A confirmation summary has been recorded for {email}.
            </p>
            <button
              type="button"
              onClick={resetAndClose}
              className="mt-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#0369A1] hover:bg-[#075985] rounded-lg transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
