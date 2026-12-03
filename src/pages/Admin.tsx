import React, { useEffect, useState } from 'react';
import { Check, Link2, MessageCircle } from 'lucide-react';
import {
  PREFIXES, PREFIX_ORDER, PrefixKey, buildLink, buildMessage, greeting, GROOM_NAME, BRIDE_NAME, MAX_SEATS,
} from '../invitation';
import { GuestInviteCard } from '../components/GuestInviteCard';

interface Generated {
  link: string;
  message: string;
  greeting: string;
  prefix: PrefixKey;
  name: string;
  seats: number;
}

const defaultSeats = (k: PrefixKey) => (k === 'mrmrs' ? 2 : k === 'family' ? 4 : 1);

export const Admin: React.FC = () => {
  const [prefix, setPrefix] = useState<PrefixKey>('mr');
  const [guestName, setGuestName] = useState('');
  const [seats, setSeats] = useState(1);
  const [generated, setGenerated] = useState<Generated | null>(null);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  const generateLink = () => {
    const name = guestName.trim();
    if (!name) {
      setError('Please enter the guest name.');
      return;
    }
    if (!Number.isInteger(seats) || seats < 1 || seats > MAX_SEATS) {
      setError(`Reserved seats must be between 1 and ${MAX_SEATS}.`);
      return;
    }
    setError('');
    const link = buildLink(window.location.origin, prefix, name, seats);
    setGenerated({
      link,
      message: buildMessage(prefix, name, link),
      greeting: greeting(prefix, name),
      prefix,
      name,
      seats,
    });
  };

  const copy = async (text: string, note: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(note);
    } catch {
      setToast('Copy failed – please copy manually');
    }
  };

  const field = 'w-full p-3 rounded-lg border border-stone-200 focus:ring-2 focus:ring-[#B98A2F]/40 focus:border-[#B98A2F] outline-none transition-all bg-white';
  const copyBtn = 'flex-1 flex items-center justify-center gap-2 py-3 rounded-lg border font-medium text-sm transition-colors disabled:opacity-40 disabled:cursor-not-allowed';

  return (
    <div className="min-h-screen bg-[#fbf6ec] px-4 py-8 sm:p-8 font-sans text-stone-800 flex justify-center items-start">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-[#B98A2F]/20 mt-6 sm:mt-12">
        <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#8C6420] mb-1 text-center">
          Invitation Link Generator
        </h1>
        <p className="text-center text-sm text-stone-400 mb-8">
          {GROOM_NAME} &amp; {BRIDE_NAME}
        </p>

        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-[10rem_1fr] gap-5">
            <div className="space-y-2">
              <label htmlFor="prefix" className="block text-sm font-medium text-stone-600">Select Prefix</label>
              <select
                id="prefix"
                value={prefix}
                onChange={(e) => {
                  const k = e.target.value as PrefixKey;
                  setPrefix(k);
                  setSeats(defaultSeats(k));
                }}
                className={field}
              >
                {PREFIX_ORDER.map((k) => (
                  <option key={k} value={k}>{PREFIXES[k].label}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="guest" className="block text-sm font-medium text-stone-600">Guest Name</label>
              <input
                id="guest"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && generateLink()}
                placeholder="e.g. Sanjaya"
                className={field}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="seats" className="block text-sm font-medium text-stone-600">Reserved Seats</label>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => setSeats((n) => Math.max(1, n - 1))}
                className="w-12 h-12 rounded-lg border border-stone-200 text-xl text-stone-600 hover:bg-stone-50" aria-label="Fewer seats">−</button>
              <input
                id="seats"
                type="number"
                inputMode="numeric"
                min={1}
                max={MAX_SEATS}
                value={seats}
                onChange={(e) => setSeats(parseInt(e.target.value, 10) || 1)}
                className={`${field} text-center text-lg font-semibold w-24`}
              />
              <button type="button" onClick={() => setSeats((n) => Math.min(MAX_SEATS, n + 1))}
                className="w-12 h-12 rounded-lg border border-stone-200 text-xl text-stone-600 hover:bg-stone-50" aria-label="More seats">+</button>
            </div>
            <p className="text-xs text-stone-400">Shown to the guest in the RSVP section; they can't confirm more than this.</p>
          </div>

          {error && <p className="text-sm text-red-500">{error}</p>}

          <button
            onClick={generateLink}
            className="w-full py-4 bg-[#8C6420] text-white rounded-lg font-medium hover:bg-[#B98A2F] transition-colors shadow-md"
          >
            Generate Link
          </button>

          <div className="flex flex-col sm:flex-row gap-3">
            <button
              disabled={!generated}
              onClick={() => generated && copy(generated.link, 'Link copied!')}
              className={`${copyBtn} border-stone-200 text-stone-700 hover:bg-stone-50`}
            >
              <Link2 size={16} /> Copy Link Only
            </button>
            <button
              disabled={!generated}
              onClick={() => generated && copy(generated.message, 'Message copied!')}
              className={`${copyBtn} border-[#B98A2F]/50 text-[#8C6420] hover:bg-[#fcf8ee]`}
            >
              <MessageCircle size={16} /> Copy Full Message
            </button>
          </div>

          {generated && (
            <div className="space-y-6 border-t border-stone-100 pt-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-stone-600">Generated Link</p>
                <a
                  href={generated.link}
                  target="_blank"
                  rel="noreferrer"
                  className="block break-all p-3 bg-stone-50 rounded-lg border border-stone-200 text-sm font-mono text-[#8C6420] hover:underline"
                >
                  {generated.link}
                </a>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-stone-600">Greeting</p>
                <p className="p-3 bg-[#fcf8ee] rounded-lg border border-[#B98A2F]/30 text-lg font-serif text-[#8C6420]">
                  {generated.greeting}
                </p>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-stone-600">On the website</p>
                <div className="rounded-xl bg-[#F5EDDC] p-4 sm:p-6">
                  <GuestInviteCard prefix={generated.prefix} guest={generated.name} compact />
                  <p className="mt-3 text-center text-sm text-[#5A4A33]">
                    Reserved seats: <span className="font-bold text-[#8C6420]">{generated.seats}</span>
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-stone-600">WhatsApp message</p>
                <pre className="w-full p-4 bg-stone-50 rounded-lg border border-stone-200 text-sm text-stone-700 whitespace-pre-wrap font-sans leading-relaxed">
                  {generated.message}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>

      {toast && (
        <div role="status" className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-stone-900 text-white text-sm px-4 py-2.5 rounded-full shadow-lg">
          <Check size={16} className="text-green-400" /> {toast}
        </div>
      )}
    </div>
  );
};
