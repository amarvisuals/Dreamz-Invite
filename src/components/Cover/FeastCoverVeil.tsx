import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DoorOpen, Sparkles } from 'lucide-react';
import { feastEventData } from '../../data/feastEventData';
import { useMusicPlayer } from '../../hooks/useMusicPlayer';
import { playPartyFanfareChime } from '../../lib/soundEffects';
import { useMotionProfile } from '../../animations/motionConfig';
import { DreamzInstituteCrest } from '../common/DreamzMotifs';

interface FeastCoverVeilProps {
  onReleaseHero: () => void;
  onComplete: () => void;
}

const PARTY_CONFETTI = [
  { x: -175, y: -115, rot: -65, color: '#FFC83D' },
  { x: 170, y: -120, rot: 75, color: '#FF3E7F' },
  { x: -105, y: -165, rot: -95, color: '#38BDF8' },
  { x: 102, y: -158, rot: 90, color: '#FFC83D' },
  { x: -200, y: 24, rot: -35, color: '#FF3E7F' },
  { x: 195, y: 28, rot: 45, color: '#A855F7' },
  { x: -125, y: 125, rot: -60, color: '#FFC83D' },
  { x: 125, y: 120, rot: 70, color: '#FF3E7F' },
];

export const FeastCoverVeil: React.FC<FeastCoverVeilProps> = ({
  onReleaseHero,
  onComplete,
}) => {
  const { startFromInteraction, sfxEnabled } = useMusicPlayer();
  const { prefersReduced } = useMotionProfile();
  const [opening, setOpening] = useState(false);

  const handleOpenDoors = () => {
    if (opening) return;
    setOpening(true);
    playPartyFanfareChime(sfxEnabled);
    void startFromInteraction(true);
    window.setTimeout(onReleaseHero, prefersReduced ? 60 : 220);
    window.setTimeout(onComplete, prefersReduced ? 180 : 1150);
  };

  return (
    <motion.div
      data-testid="feast-cover-veil"
      initial={{ opacity: 1 }}
      animate={opening ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: prefersReduced ? 0.14 : 0.45, delay: opening && !prefersReduced ? 0.72 : 0 }}
      style={{ perspective: '1400px' }}
      className={`fixed inset-0 z-50 h-[100svh] w-full bg-[#090617] text-white overflow-hidden select-none flex items-center justify-center p-4 ${
        opening ? 'pointer-events-none' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Dreamz Computer Institute VIP Party Doors"
    >
      {/* Glowing Party Stage Revealed Behind the Doors */}
      <img
        src={feastEventData.cover.backdropImage}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-80"
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
          opening ? 'opacity-100' : 'opacity-40'
        }`}
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(255,200,61,0.45) 0%, rgba(255,62,127,0.22) 42%, rgba(9,6,23,0.92) 85%)',
        }}
      />

      {/* 3D Left & Right Swinging VIP Gala Double Doors */}
      <motion.div
        aria-hidden="true"
        initial={{ rotateY: 0, x: '0%' }}
        animate={opening && !prefersReduced ? { rotateY: -88, x: '-16%' } : { rotateY: 0, x: '0%' }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
        className="pointer-events-none absolute inset-y-0 left-0 w-1/2 z-10 bg-gradient-to-br from-[#2B0A3D] via-[#1A082A] to-[#0E051A] border-r-2 border-[#FFC83D]/70 shadow-[inset_-12px_0_32px_rgba(0,0,0,0.65)] flex items-center justify-end pr-4 sm:pr-8"
      >
        <div className="h-[68%] w-[82%] rounded-2xl border border-[#FFC83D]/35 bg-[#120621]/55 relative">
          <div className="absolute right-3 top-1/2 -translate-y-1/2 w-2.5 h-16 rounded-full bg-gradient-to-b from-[#FFC83D] to-[#FF9F1C] shadow-[0_0_16px_rgba(255,200,61,0.8)]" />
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        initial={{ rotateY: 0, x: '0%' }}
        animate={opening && !prefersReduced ? { rotateY: 88, x: '16%' } : { rotateY: 0, x: '0%' }}
        transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 z-10 bg-gradient-to-bl from-[#2B0A3D] via-[#1A082A] to-[#0E051A] border-l-2 border-[#FFC83D]/70 shadow-[inset_12px_0_32px_rgba(0,0,0,0.65)] flex items-center justify-start pl-4 sm:pl-8"
      >
        <div className="h-[68%] w-[82%] rounded-2xl border border-[#FFC83D]/35 bg-[#120621]/55 relative">
          <div className="absolute left-3 top-1/2 -translate-y-1/2 w-2.5 h-16 rounded-full bg-gradient-to-b from-[#FFC83D] to-[#FF9F1C] shadow-[0_0_16px_rgba(255,200,61,0.8)]" />
        </div>
      </motion.div>

      {/* Center Party Pass Crest Overlaid on the Doors */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.94, y: 18 }}
        animate={
          opening
            ? { opacity: 0, scale: prefersReduced ? 1 : 1.15 }
            : { opacity: 1, scale: 1, y: 0 }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 w-full max-w-md rounded-[30px] bg-[#140928]/94 px-6 py-8 sm:px-9 sm:py-10 text-center party-neon-card backdrop-blur-md"
      >
        <motion.div
          animate={prefersReduced ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="flex justify-center mb-3.5"
        >
          <DreamzInstituteCrest className="w-18 h-18 sm:w-22 sm:h-22 drop-shadow-[0_0_22px_rgba(255,200,61,0.45)]" />
        </motion.div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#8B1358] to-[#FF3E7F] px-4 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-white shadow-md">
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{feastEventData.cover.eyebrow}</span>
        </span>

        <p className="mt-4 font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[#FFC83D]">
          {feastEventData.institute.name}
        </p>

        <h1
          className="mt-1.5 font-display font-extrabold tracking-tight text-white"
          style={{ fontSize: 'clamp(28px, 5.6vw, 44px)', lineHeight: 1.06 }}
        >
          {feastEventData.cover.eventHeadline}
        </h1>

        <p className="mt-1.5 font-heading font-semibold text-sm sm:text-base tracking-wider text-pink-200">
          {feastEventData.institute.tagline} · Music, Dance & Feast
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-xs font-bold">
          <span className="rounded-full bg-[#090617] border border-[#FFC83D]/55 px-4 py-1.5 text-white">
            {feastEventData.cover.dateDisplay}
          </span>
          <span className="rounded-full bg-[#FFC83D] px-4 py-1.5 text-[#140928]">
            {feastEventData.cover.entryFeeBadge}
          </span>
        </div>

        <div className="mt-6">
          <motion.button
            type="button"
            data-testid="feast-enter-btn"
            onClick={handleOpenDoors}
            whileHover={prefersReduced ? undefined : { scale: 1.04 }}
            whileTap={prefersReduced ? undefined : { scale: 0.96 }}
            className="relative overflow-hidden cta-shimmer inline-flex items-center justify-center gap-2 min-h-[52px] w-full sm:w-auto px-8 py-3 rounded-full bg-gradient-to-r from-[#FF3E7F] via-[#FF7A18] to-[#FFC83D] text-[#090617] font-heading font-extrabold text-sm sm:text-base tracking-wide shadow-[0_10px_30px_rgba(255,62,127,0.45)] cursor-pointer"
          >
            <DoorOpen className="w-5 h-5" aria-hidden="true" />
            <span>Open Party Doors</span>
          </motion.button>
        </div>
      </motion.div>

      {/* Confetti Burst When Doors Swing Open */}
      {opening && !prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center">
          {PARTY_CONFETTI.map((c, i) => (
            <motion.span
              key={i}
              initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.8 }}
              animate={{ x: c.x, y: c.y, opacity: 0, rotate: c.rot, scale: 1.5 }}
              transition={{ duration: 0.9, ease: 'easeOut' }}
              style={{ backgroundColor: c.color }}
              className="absolute block w-3.5 h-3.5 rounded-sm"
            />
          ))}
        </div>
      )}
    </motion.div>
  );
};
