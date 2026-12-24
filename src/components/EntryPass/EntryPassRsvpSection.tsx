import React, { useState } from 'react';
import { CalendarPlus, CheckCircle2, MapPin, Send, Ticket } from 'lucide-react';
import { feastEventData } from '../../data/feastEventData';

const PASS_OUT_YEARS = [
  'Current Student (2026)',
  '2026',
  '2025',
  '2024',
  '2023',
  '2022',
  '2021',
  '2020',
  '2019',
  '2018',
  '2017',
  '2016',
];

export const EntryPassRsvpSection: React.FC = () => {
  const { passRsvp, institute, meta } = feastEventData;
  const [studentName, setStudentName] = useState('');
  const [passOutYear, setPassOutYear] = useState('');
  const [batchName, setBatchName] = useState('');
  const [diet, setDiet] = useState<'Veg' | 'Non-Veg'>('Veg');
  const [passes, setPasses] = useState(1);
  const [confirmed, setConfirmed] = useState(false);

  const totalFee = passes * 250;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!studentName.trim() || !passOutYear) return;
    setConfirmed(true);
  };

  const handleWhatsApp = () => {
    const text = [
      `Hello! Confirming my Entry Pass for ${institute.name} — Grand Feast Day Celebration (27th Dec 2026):`,
      `Name: ${studentName.trim() || 'Student'}`,
      `Pass-Out Year: ${passOutYear}`,
      batchName.trim() ? `Course/Batch: ${batchName.trim()}` : null,
      `Preference: ${diet}`,
      `Passes: ${passes} (Entry Fee: ₹${totalFee}/-)`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(
      `https://wa.me/${passRsvp.whatsappNumber}?text=${encodeURIComponent(text)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleDownloadIcs = () => {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Dreamz Computer Institute//Grand Feast 2026//EN',
      'BEGIN:VEVENT',
      'UID:dreamz-grand-feast-2026@dreamz.local',
      'DTSTAMP:20261223T060000Z',
      `DTSTART;TZID=${meta.timezone}:20261227T123000`,
      `DTEND;TZID=${meta.timezone}:20261227T180000`,
      'SUMMARY:Dreamz Computer Institute - 10 Year Grand Feast Celebration',
      'DESCRIPTION:Stage Program with Music, Dance & Fun + Grand Feast + Amul Con Icecream gifted by Niranjan Sir! Entry Fee: Rs.250/-',
      `LOCATION:${passRsvp.venueName}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dreamz-grand-feast-2026.ics';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="entry-pass"
      aria-label="Entry Pass and Celebration RSVP"
      className="relative py-16 sm:py-24 px-4 sm:px-6 party-velvet-bg text-white"
    >
      <div className="mx-auto max-w-4xl rounded-[32px] bg-[#150A2B] p-6 sm:p-11 party-neon-card">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF3E7F] to-[#FFC83D] px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#090617]">
              <Ticket className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{passRsvp.eyebrow}</span>
            </span>

            <h2
              className="mt-3 font-heading font-extrabold text-white"
              style={{ fontSize: 'clamp(26px, 3.4vw, 34px)', lineHeight: 1.15 }}
            >
              {passRsvp.heading}
            </h2>

            <div className="mt-5 rounded-2xl bg-gradient-to-br from-[#6B1049] to-[#2B0A44] p-5 border border-[#FFC83D]/55">
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FFC83D]">
                Celebration Entry Fee
              </p>
              <p className="mt-1 font-display font-extrabold text-3xl sm:text-4xl text-[#FFC83D]">
                {passRsvp.entryFeeDisplay}
                <span className="ml-2 font-sans text-xs font-medium text-purple-100">
                  per student
                </span>
              </p>
              <p className="mt-2 font-sans text-xs text-purple-100/90">
                Includes Stage Program, Full Grand Feast & Niranjan Sir’s Icecream Treat.
              </p>
            </div>

            <div className="mt-5 rounded-2xl bg-[#090617]/80 border border-[#FFC83D]/35 p-4 text-sm text-white">
              <p className="font-bold flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#FF3E7F] shrink-0" aria-hidden="true" />
                <span>{passRsvp.venueName}</span>
              </p>
              <p className="mt-1 text-xs text-purple-100/80 leading-relaxed">{passRsvp.venueAddress}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={passRsvp.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-[#FFC83D]/55 text-xs font-bold text-[#FFC83D] hover:bg-[#FFC83D] hover:text-[#090617] transition"
                >
                  Open Maps
                </a>
                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#FF3E7F]/55 text-xs font-bold text-white hover:bg-[#FF3E7F]/25 transition cursor-pointer"
                >
                  <CalendarPlus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Save Date</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            {confirmed ? (
              <div className="rounded-2xl bg-[#090617]/85 border border-[#FFC83D] p-6 sm:p-8 text-center">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" aria-hidden="true" />
                <h3 className="mt-3 font-heading font-extrabold text-2xl text-white">
                  See You at the Party, {studentName}!
                </h3>
                <p className="mt-2 font-sans text-sm text-purple-100">
                  Reserved {passes} {passes === 1 ? 'pass' : 'passes'} ({diet}) · Batch Year:{' '}
                  <strong className="text-[#FFC83D]">{passOutYear}</strong> · Total Entry Fee:{' '}
                  <strong className="text-[#FFC83D]">₹{totalFee}/-</strong>
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleWhatsApp}
                    className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full bg-gradient-to-r from-[#FF3E7F] to-[#FFC83D] text-[#090617] font-heading font-extrabold text-sm hover:brightness-105 transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Pass on WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmed(false)}
                    className="inline-flex items-center min-h-[46px] px-5 py-2.5 rounded-full border border-[#FFC83D]/45 text-xs font-bold text-white hover:bg-[#2B1252] transition cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="student-name" className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                    Student / Guest Full Name *
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full min-h-[46px] rounded-xl border border-[#FFC83D]/45 bg-[#090617]/80 px-4 py-2.5 text-sm text-white placeholder:text-purple-300/45 focus:outline-none focus:ring-2 focus:ring-[#FFC83D]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pass-out-year" className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                      Pass-Out / Batch Year *
                    </label>
                    <select
                      id="pass-out-year"
                      required
                      value={passOutYear}
                      onChange={(e) => setPassOutYear(e.target.value)}
                      className="w-full min-h-[46px] rounded-xl border border-[#FFC83D]/45 bg-[#090617] px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FFC83D]"
                    >
                      <option value="" disabled>
                        Select pass-out year
                      </option>
                      {PASS_OUT_YEARS.map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="batch-name" className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                      Course / Batch (Optional)
                    </label>
                    <input
                      id="batch-name"
                      type="text"
                      value={batchName}
                      onChange={(e) => setBatchName(e.target.value)}
                      placeholder="e.g., PGDCA / Tally / Web"
                      className="w-full min-h-[46px] rounded-xl border border-[#FFC83D]/45 bg-[#090617]/80 px-4 py-2.5 text-sm text-white placeholder:text-purple-300/45 focus:outline-none focus:ring-2 focus:ring-[#FFC83D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="pass-count" className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                      Number of Passes
                    </label>
                    <select
                      id="pass-count"
                      value={passes}
                      onChange={(e) => setPasses(Number(e.target.value))}
                      className="w-full min-h-[46px] rounded-xl border border-[#FFC83D]/45 bg-[#090617] px-4 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-[#FFC83D]"
                    >
                      {Array.from({ length: passRsvp.maxPasses }).map((_, idx) => {
                        const count = idx + 1;
                        return (
                          <option key={count} value={count}>
                            {count} {count === 1 ? 'Pass' : 'Passes'} (₹{count * 250}/-)
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div>
                    <span className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                      Feast Preference
                    </span>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(['Veg', 'Non-Veg'] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setDiet(option)}
                          className={`min-h-[46px] rounded-xl border text-xs sm:text-sm font-bold transition cursor-pointer ${
                            diet === option
                              ? 'bg-gradient-to-r from-[#FF3E7F] to-[#FFC83D] text-[#090617] border-transparent'
                              : 'bg-[#090617]/80 text-white border-[#FFC83D]/40 hover:bg-[#2B1252]'
                          }`}
                        >
                          {option === 'Veg' ? 'Veg Feast' : 'Non-Veg'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  data-testid="confirm-pass-btn"
                  className="w-full min-h-[50px] mt-2 rounded-full bg-gradient-to-r from-[#FF3E7F] via-[#FF7A18] to-[#FFC83D] text-[#090617] font-heading font-extrabold text-sm sm:text-base tracking-wide shadow-[0_10px_26px_rgba(255,62,127,0.35)] hover:brightness-105 active:scale-[0.99] transition cursor-pointer"
                >
                  Confirm Party Pass · ₹{totalFee}/-
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
