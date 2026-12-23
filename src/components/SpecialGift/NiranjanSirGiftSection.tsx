import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Gift, Sparkles } from 'lucide-react';
import { feastEventData } from '../../data/feastEventData';
import { useMusicPlayer } from '../../hooks/useMusicPlayer';
import { playPartyFanfareChime } from '../../lib/soundEffects';
import { DEFAULT_VIEWPORT, GALA_SPRINGS, useMotionProfile } from '../../animations/motionConfig';

const GIFT_SPARKLES = [
  { x: -105, y: -64, color: '#F5D06F' },
  { x: 96, y: -72, color: '#FB7185' },
  { x: -64, y: -96, color: '#E5B34B' },
  { x: 68, y: -92, color: '#F5D06F' },
  { x: -115, y: 18, color: '#E11D48' },
  { x: 112, y: 24, color: '#F5D06F' },
];

export const NiranjanSirGiftSection: React.FC = () => {
  const { specialGift } = feastEventData;
  const { prefersReduced } = useMotionProfile();
  const { sfxEnabled, isMuted } = useMusicPlayer();
  const [unwrapped, setUnwrapped] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleUnwrap = () => {
    setUnwrapped(true);
    setBurstKey((k) => k + 1);
    playPartyFanfareChime(sfxEnabled && !isMuted);
  };

  return (
    <section
      id="special-gift"
      aria-label="Special Gift From Niranjan Sir"
      className="relative py-16 sm:py-24 px-4 sm:px-6 gala-spotlight-bg text-[#FFF6EA]"
    >
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={DEFAULT_VIEWPORT}
        transition={GALA_SPRINGS.reveal(0, 0.85)}
        className="mx-auto max-w-5xl rounded-[32px] overflow-hidden bg-gradient-to-br from-[#4A0918] via-[#260D2A] to-[#141838] marquee-gold-border"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-6 p-7 sm:p-11 text-center lg:text-left relative">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5D06F]/55 bg-[#0E1129]/75 px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5D06F]">
              <Gift className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{specialGift.eyebrow}</span>
            </span>

            <p className="mt-5 font-sans text-sm sm:text-base font-extrabold uppercase tracking-[0.22em] text-[#F5D06F]">
              {specialGift.presenterLine}
            </p>

            <h2
              className="mt-2 font-display font-extrabold text-[#FFF6EA]"
              style={{ fontSize: 'var(--text-sec-title)', lineHeight: 1.08 }}
            >
              {specialGift.giftName}
            </h2>

            <p className="mt-4 font-sans text-sm sm:text-base text-[#F3DFC2] leading-relaxed">
              {specialGift.subnote}
            </p>

            <div className="mt-7 relative inline-block">
              <motion.button
                type="button"
                data-testid="unwrap-gift-btn"
                onClick={handleUnwrap}
                whileHover={prefersReduced ? undefined : { scale: 1.03 }}
                whileTap={prefersReduced ? undefined : { scale: 0.96 }}
                className="relative z-10 inline-flex items-center justify-center gap-2 min-h-[48px] px-7 py-3 rounded-full bg-gradient-to-r from-[#E5B34B] via-[#F5D06F] to-[#E5B34B] text-[#1A0D07] font-sans font-bold text-sm shadow-lg hover:brightness-105 transition cursor-pointer"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>{unwrapped ? 'Sweet Surprise Unlocked! 🍨🎉' : specialGift.ctaReveal}</span>
              </motion.button>

              {burstKey > 0 && !prefersReduced && (
                <div key={burstKey} aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
                  {GIFT_SPARKLES.map((s, i) => (
                    <motion.span
                      key={i}
                      initial={{ x: 0, y: 0, opacity: 1, scale: 0.7 }}
                      animate={{ x: s.x, y: s.y, opacity: 0, scale: 1.35 }}
                      transition={{ duration: 0.75, ease: 'easeOut' }}
                      style={{ backgroundColor: s.color }}
                      className="absolute block w-3 h-3 rounded-full"
                    />
                  ))}
                </div>
              )}

              {unwrapped && (
                <motion.p
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 font-serif italic font-medium text-lg text-[#F5D06F]"
                >
                  Thank you, Niranjan Sir, for making our 10-Year Celebration even sweeter!
                </motion.p>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 h-full min-h-[280px] sm:min-h-[360px] overflow-hidden relative">
            <img
              src={specialGift.image}
              alt="Celebration gift boxes and triple-scoop ice cream cone treat"
              loading="lazy"
              className={`w-full h-full object-cover transition-transform duration-700 ${
                unwrapped ? 'scale-105' : 'scale-100'
              }`}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};
