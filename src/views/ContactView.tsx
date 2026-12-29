import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  AtSign,
  Calendar,
  Check,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { CinematicImage } from '../components/CinematicImage';
import { STUDIO_CONTACT } from '../data/studioData';
import { StoredInquiry } from '../types';

interface ContactViewProps {
  onSubmitInquiry: (inquiry: Omit<StoredInquiry, 'id' | 'createdAt'>) => void;
  onOpenScheduler: () => void;
}

export function ContactView({ onSubmitInquiry, onOpenScheduler }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState('');
  const [budget, setBudget] = useState('');
  const [brief, setBrief] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitInquiry({
      name: name.trim(),
      email: email.trim(),
      company: company.trim(),
      service,
      budget,
      brief: brief.trim(),
    });
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setCompany('');
    setService('');
    setBudget('');
    setBrief('');
    setSubmitted(false);
  };

  return (
    <div className="w-full ambient-azure-glow">
      <div className="w-full max-w-7xl mx-auto px-5 md:px-10 py-14 md:py-20">
        {/* Editorial Header */}
        <section className="mb-12 max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.14em] text-[#0369A1] mb-3">
            Start a Project
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-tight leading-[1.1] text-slate-900 mb-4">
            Let&apos;s Bring Your Visual Story to Life
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Whether you are commissioning a flagship brand film, an AI-assisted commercial campaign, or an episodic micro drama, our studio is ready to collaborate.
          </p>
        </section>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Project Inquiry Form */}
          <section className="lg:col-span-7 bg-[#F8FAFC] border border-slate-200 rounded-xl p-6 md:p-10 shadow-sm">
            {!submitted ? (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Elena Vance"
                      className="w-full bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-[#0369A1] focus:ring-1 focus:ring-[#0369A1] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elena@maisonlumiere.com"
                      className="w-full bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-[#0369A1] focus:ring-1 focus:ring-[#0369A1] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Company / Brand
                    </label>
                    <input
                      id="contact-company"
                      name="company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Maison Lumière"
                      className="w-full bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-[#0369A1] focus:ring-1 focus:ring-[#0369A1] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-service"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Service Interest
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-white border border-slate-200 text-slate-900 text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-[#0369A1] focus:ring-1 focus:ring-[#0369A1] transition-colors"
                    >
                      <option value="" disabled>
                        Select a discipline
                      </option>
                      <option value="AI Filmmaking">AI Filmmaking</option>
                      <option value="Brand Film">Brand Film</option>
                      <option value="UGC Ads">UGC Ads</option>
                      <option value="VFX">VFX</option>
                      <option value="Micro Drama">Micro Drama</option>
                      <option value="YouTube">YouTube</option>
                      <option value="Education">Education</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Budget Range
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    required
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-white border border-slate-200 text-slate-900 text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-[#0369A1] focus:ring-1 focus:ring-[#0369A1] transition-colors"
                  >
                    <option value="" disabled>
                      Estimated production budget
                    </option>
                    <option value="$10k – $25k">$10k – $25k</option>
                    <option value="$25k – $50k">$25k – $50k</option>
                    <option value="$50k – $100k">$50k – $100k</option>
                    <option value="$100k+">$100k+</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-brief"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Project Brief
                  </label>
                  <textarea
                    id="contact-brief"
                    name="brief"
                    required
                    rows={5}
                    value={brief}
                    onChange={(e) => setBrief(e.target.value)}
                    placeholder="Share your vision, timeline, deliverables, and creative references..."
                    className="w-full bg-white border border-slate-200 text-slate-900 placeholder-slate-400 text-sm rounded-lg px-4 py-3 focus:outline-none focus:border-[#0369A1] focus:ring-1 focus:ring-[#0369A1] transition-colors resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#0369A1] hover:bg-[#075985] text-white text-sm font-semibold px-7 py-3.5 rounded-lg transition-colors shadow-sm whitespace-nowrap"
                  >
                    <span>Send Inquiry</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-slate-500">NDA-ready upon request</span>
                </div>
              </form>
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-sky-50 border border-[#0EA5E9]/40 flex items-center justify-center mx-auto text-[#0369A1]">
                  <Check className="w-6 h-6" />
                </div>
                <h2 className="font-display text-2xl text-slate-900">Inquiry Received</h2>
                <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out, {name}. Our executive producer will review your brief and respond to {email} within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-sm font-semibold text-[#0369A1] hover:text-[#1E3A8A] underline underline-offset-4 transition-colors"
                >
                  Send another inquiry
                </button>
              </div>
            )}
          </section>

          {/* Right Column: Studio Contact Details & Discovery Call */}
          <aside className="lg:col-span-5 space-y-6">
            {/* Studio Contact Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5 shadow-sm">
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <h2 className="font-display text-2xl text-slate-900">Studio Contact</h2>
                <span className="text-xs font-medium text-[#0369A1]">{STUDIO_CONTACT.availability}</span>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-[#0369A1] mt-0.5 shrink-0" strokeWidth={1.7} />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Direct Email</p>
                    <a
                      href={`mailto:${STUDIO_CONTACT.email}`}
                      className="text-sm font-medium text-slate-900 hover:text-[#0369A1] transition-colors break-all"
                    >
                      {STUDIO_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-[#0369A1] mt-0.5 shrink-0" strokeWidth={1.7} />
                  <div>
                    <p className="text-xs text-slate-500">Phone / WhatsApp</p>
                    <a
                      href={STUDIO_CONTACT.phoneHref}
                      className="text-sm font-medium text-slate-900 hover:text-[#0369A1] transition-colors tabular-nums"
                    >
                      {STUDIO_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-[#0369A1] mt-0.5 shrink-0" strokeWidth={1.7} />
                  <div>
                    <p className="text-xs text-slate-500">Studio Location</p>
                    <p className="text-sm font-medium text-slate-900">
                      {STUDIO_CONTACT.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <AtSign className="w-5 h-5 text-[#0369A1] mt-0.5 shrink-0" strokeWidth={1.7} />
                  <div>
                    <p className="text-xs text-slate-500">Instagram</p>
                    <a
                      href={STUDIO_CONTACT.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-slate-900 hover:text-[#0369A1] transition-colors"
                    >
                      {STUDIO_CONTACT.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Book a 15-Min Discovery Call Card */}
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm group">
              <div className="relative aspect-video w-full overflow-hidden bg-slate-900">
                <CinematicImage
                  src={STUDIO_CONTACT.callCardImage}
                  alt={STUDIO_CONTACT.callCardAlt}
                  fallbackTitle="Book a Discovery Call"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent" />
              </div>
              <div className="p-6 space-y-5">
                <div>
                  <h3 className="font-display text-2xl text-slate-900 mb-2">
                    Book a 15-Min Discovery Call
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Consult directly with {STUDIO_CONTACT.founder} on AI brand films, UGC campaigns, custom digital products, or 1-on-1 AI training.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenScheduler}
                  className="inline-flex items-center justify-center gap-2 w-full border border-[#0369A1]/40 text-[#0369A1] hover:bg-sky-50 hover:border-[#0369A1] text-sm font-semibold px-5 py-3 rounded-lg transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Call</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
