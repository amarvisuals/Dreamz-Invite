import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { feastEventData } from '../../data/feastEventData';
import { DEFAULT_VIEWPORT, GALA_SPRINGS, useMotionProfile } from '../../animations/motionConfig';
import { useMusicPlayer } from '../../hooks/useMusicPlayer';
import { playPartyFanfareChime } from '../../lib/soundEffects';

function computeTimeLeft(targetIso: string) {
  const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    started: diff === 0,
  };
}

export const MilestoneAndCountdownSection: React.FC = () => {
  const { milestone, meta, institute } = feastEventData;
  const { prefersReduced } = useMotionProfile();
  const { sfxEnabled, isMuted } = useMusicPlayer();
  const [timeLeft, setTimeLeft] = useState(() => computeTimeLeft(meta.eventDateIso));

  // Interactive Scratch-to-Reveal Date Card state
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scratchingRef = useRef(false);
  const scratchedCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(meta.eventDateIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, [meta.eventDateIso]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, '#D99B26');
    grad.addColorStop(0.5, '#FFE07D');
    grad.addColorStop(1, '#C77A12');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle diagonal shimmer stripes
    ctx.strokeStyle = 'rgba(255,255,255,0.22)';
    ctx.lineWidth = 10;
    for (let x = -canvas.height; x < canvas.width + canvas.height; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + canvas.height, canvas.height);
      ctx.stroke();
    }

    ctx.fillStyle = '#2A1006';
    ctx.font = 'bold 17px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ SCRATCH HERE TO REVEAL DATE ✨', canvas.width / 2, canvas.height / 2 + 6);
  }, [revealed]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    scratchedCountRef.current += 1;
    if (scratchedCountRef.current >= 16) {
      setRevealed(true);
      playPartyFanfareChime(sfxEnabled && !isMuted);
    }
  };

  const handleQuickReveal = () => {
    setRevealed(true);
    playPartyFanfareChime(sfxEnabled && !isMuted);
  };

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="milestone"
      aria-label="Scratch to Reveal Date and Countdown"
      className="relative py-16 sm:py-22 px-4 sm:px-6 party-stage-bg text-white"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={DEFAULT_VIEWPORT}
        transition={GALA_SPRINGS.reveal(0, 0.8)}
        className="mx-auto max-w-4xl rounded-[32px] bg-[#150A2B]/92 px-6 py-10 sm:px-12 sm:py-14 text-center party-neon-card"
      >
        <p className="font-heading text-xs font-extrabold uppercase tracking-[0.26em] text-[#FF3E7F]">
          {institute.milestoneBadge} · {institute.estdBadge}
        </p>

        <h2
          className="mt-3 font-display font-extrabold text-white"
          style={{ fontSize: 'var(--text-sec-title)', lineHeight: 1.1 }}
        >
          {milestone.heading}
        </h2>

        <p className="mt-3 mx-auto max-w-2xl font-sans text-sm sm:text-base leading-relaxed text-purple-100/85">
          {milestone.storyParagraph}
        </p>

        {/* Interactive Gold Scratch-Off Date Reveal Card */}
        <div className="mt-8 mx-auto max-w-md">
          <div className="relative min-h-[156px] sm:min-h-[168px] rounded-2xl overflow-hidden border-2 border-[#FFC83D] bg-gradient-to-r from-[#2D0A45] via-[#6B1049] to-[#2D0A45] flex flex-col items-center justify-center px-5 py-4 shadow-[0_0_28px_rgba(255,200,61,0.28)]">
            <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#FFC83D]">
              SAVE THE PARTY DATE
            </span>
            <p className="mt-1.5 font-display font-extrabold text-xl sm:text-2xl text-white">
              27th DECEMBER 2026
            </p>
            <p className="mt-1 font-heading text-xs sm:text-sm font-semibold text-pink-200">
              Sunday · 12:30 PM Onwards · Entry Fee ₹250/-
            </p>

            {!revealed && (
              <canvas
                ref={canvasRef}
                width={440}
                height={144}
                data-testid="scratch-date-canvas"
                onPointerDown={(e) => {
                  scratchingRef.current = true;
                  scratchAt(e.clientX, e.clientY);
                }}
                onPointerMove={(e) => {
                  if (scratchingRef.current) scratchAt(e.clientX, e.clientY);
                }}
                onPointerUp={() => {
                  scratchingRef.current = false;
                }}
                onPointerLeave={() => {
                  scratchingRef.current = false;
                }}
                className="absolute inset-0 w-full h-full cursor-crosshair touch-none"
              />
            )}
          </div>

          <button
            type="button"
            data-testid="quick-reveal-date-btn"
            onClick={handleQuickReveal}
            className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FFC83D] hover:text-white transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{revealed ? 'Date Revealed! 🎉' : 'Scratch Above or Tap to Reveal Date'}</span>
          </button>
        </div>

        {/* Live Animated Countdown */}
        <div className="mt-9 pt-7 border-t border-[#FFC83D]/25">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-[#FFC83D] mb-5">
            {timeLeft.started ? 'Party Time Is Here!' : milestone.countdownTitle}
          </p>

          <div className="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto">
            {units.map((u) => (
              <div
                key={u.label}
                className="rounded-2xl bg-[#090617] border border-[#FF3E7F]/45 py-3.5 px-2 shadow-inner overflow-hidden"
              >
                <div className="relative h-9 sm:h-11 flex items-center justify-center">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={u.value}
                      initial={prefersReduced ? false : { y: 10, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={prefersReduced ? undefined : { y: -10, opacity: 0 }}
                      transition={{ duration: 0.24, ease: 'easeOut' }}
                      className="block font-display font-extrabold text-2xl sm:text-4xl text-[#FFC83D] tabular-nums"
                    >
                      {u.value}
                    </motion.span>
                  </AnimatePresence>
                </div>
                <span className="mt-1 block font-sans text-[10px] sm:text-xs font-bold uppercase tracking-[0.16em] text-purple-200/80">
                  {u.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};
