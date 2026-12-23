import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, ChevronDown, Music, Sparkles, Ticket } from 'lucide-react';
import { feastEventData } from '../../data/feastEventData';
import { GALA_SPRINGS, useMotionProfile } from '../../animations/motionConfig';
import { DreamzInstituteCrest, GoldMarqueeDivider, HeroPartyCanvas } from '../common/DreamzMotifs';

export const FeastHeroSection: React.FC<{ stageReady: boolean }> = ({ stageReady }) => {
  const { prefersReduced, enableParallax } = useMotionProfile();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const titleY = useTransform(scrollYProgress, [0, 1], ['0%', '22%']);

  return (
    <section
      ref={heroRef}
      id="home"
      aria-label="Dreamz Computer Institute Grand Feast Hero"
      className="relative min-h-[94svh] flex flex-col justify-between overflow-hidden bg-[#090617] text-white"
    >
      <motion.div
        aria-hidden="true"
        style={enableParallax ? { y: bgY } : undefined}
        initial={prefersReduced ? false : { scale: 1.08, opacity: 0.72 }}
        animate={stageReady ? { scale: 1, opacity: 1 } : { scale: 1.08, opacity: 0.72 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={feastEventData.hero.stageBackdropImage}
          alt=""
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#090617]/75 via-[#15092B]/42 to-[#090617]" />
      </motion.div>

      {/* Floating Party Confetti Canvas */}
      <HeroPartyCanvas active={stageReady} />

      {/* Party Laser Beams */}
      {!prefersReduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-10">
          <div
            className="party-laser-left absolute -top-12 left-[16%] w-56 h-[82vh] blur-2xl"
            style={{ background: 'linear-gradient(180deg, rgba(255,62,127,0.28) 0%, transparent 100%)' }}
          />
          <div
            className="party-laser-right absolute -top-12 right-[16%] w-56 h-[82vh] blur-2xl"
            style={{ background: 'linear-gradient(180deg, rgba(255,200,61,0.26) 0%, transparent 100%)' }}
          />
        </div>
      )}

      {/* Top Party Header */}
      <header className="relative z-20 mx-auto w-full max-w-6xl px-4 sm:px-8 pt-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <DreamzInstituteCrest className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
          <div className="text-left">
            <p className="font-heading text-xs sm:text-sm font-extrabold tracking-[0.14em] text-[#FFC83D]">
              {feastEventData.institute.name}
            </p>
            <p className="font-sans text-xs font-medium text-pink-200/90">
              {feastEventData.institute.tagline}
            </p>
          </div>
        </div>

        <nav aria-label="Primary event sections" className="hidden md:flex items-center gap-6 text-xs font-bold uppercase tracking-[0.16em] text-white/90">
          <a href="#milestone" className="hover:text-[#FFC83D] transition">Scratch Date</a>
          <a href="#stage" className="hover:text-[#FFC83D] transition">Stage</a>
          <a href="#feast-menu" className="hover:text-[#FFC83D] transition">Menu</a>
          <a href="#special-gift" className="hover:text-[#FFC83D] transition">Gift</a>
          <a
            href="#entry-pass"
            className="rounded-full bg-gradient-to-r from-[#FF3E7F] to-[#FFC83D] text-[#090617] px-4 py-1.5 font-extrabold hover:brightness-105 transition shadow"
          >
            Pass ₹250/-
          </a>
        </nav>
      </header>

      {/* Main Party Lockup */}
      <motion.div
        style={enableParallax ? { y: titleY } : undefined}
        className="relative z-20 mx-auto max-w-4xl px-4 sm:px-6 py-12 sm:py-16 text-center"
      >
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={stageReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={GALA_SPRINGS.reveal(0.05, 0.8)}
          className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B1358] to-[#FF3E7F] px-5 py-1.5 text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-white shadow-[0_0_24px_rgba(255,62,127,0.45)]"
        >
          <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{feastEventData.institute.milestoneBadge}</span>
          <span aria-hidden="true">·</span>
          <span>{feastEventData.institute.estdBadge}</span>
        </motion.div>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={stageReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={GALA_SPRINGS.reveal(0.14, 0.75)}
          className="mt-5 font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.26em] text-[#FFC83D]"
        >
          {feastEventData.institute.name} PRESENTS
        </motion.p>

        <motion.h1
          initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.95 }}
          animate={stageReady ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.95 }}
          transition={GALA_SPRINGS.reveal(0.22, 0.9)}
          className="mt-3 font-display font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-[#FFFFFF] via-[#FFC83D] to-[#FF3E7F]"
          style={{ fontSize: 'var(--text-hero-title)', lineHeight: 1.02 }}
        >
          GRAND FEAST
          <span className="block font-heading font-extrabold text-white mt-1.5 tracking-wide" style={{ fontSize: 'clamp(30px, 5.2vw, 56px)' }}>
            CELEBRATION NIGHT
          </span>
        </motion.h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={stageReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={GALA_SPRINGS.reveal(0.32, 0.8)}
          className="mx-auto mt-3 max-w-xl font-sans text-base sm:text-lg font-medium text-purple-100/90"
        >
          {feastEventData.hero.subtitle}
        </motion.p>

        <GoldMarqueeDivider />

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={stageReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={GALA_SPRINGS.reveal(0.4, 0.8)}
          className="mt-5 flex flex-wrap items-center justify-center gap-3"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFC83D]/55 bg-[#15092B]/90 px-4 py-2 text-xs sm:text-sm font-bold text-white">
            <Calendar className="w-4 h-4 text-[#FFC83D]" aria-hidden="true" />
            <span>{feastEventData.hero.dateLabel}</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF3E7F]/60 bg-[#15092B]/90 px-4 py-2 text-xs sm:text-sm font-bold text-white">
            <Music className="w-4 h-4 text-[#FF3E7F]" aria-hidden="true" />
            <span>Stage Program · Music, Dance & Fun</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFC83D] px-5 py-2 text-xs sm:text-sm font-extrabold text-[#090617] shadow-[0_0_20px_rgba(255,200,61,0.4)]">
            <Ticket className="w-4 h-4" aria-hidden="true" />
            <span>{feastEventData.hero.entryFeeLabel}</span>
          </span>
        </motion.div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <motion.a
            href="#milestone"
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            className="relative overflow-hidden cta-shimmer inline-flex items-center justify-center min-h-[48px] px-7 py-2.5 rounded-full bg-gradient-to-r from-[#FF3E7F] to-[#FFC83D] text-[#090617] font-heading font-extrabold text-sm shadow-lg"
          >
            Scratch & Reveal Date ✨
          </motion.a>
          <motion.a
            href="#feast-menu"
            whileHover={prefersReduced ? undefined : { y: -2 }}
            whileTap={prefersReduced ? undefined : { scale: 0.97 }}
            className="inline-flex items-center justify-center min-h-[48px] px-7 py-2.5 rounded-full border border-[#FFC83D]/65 bg-[#1A0B33]/85 text-white font-heading font-bold text-sm hover:bg-[#8B1358]/65 transition"
          >
            Explore Feast Menu
          </motion.a>
        </div>
      </motion.div>

      <div className="relative z-20 pb-6 flex justify-center">
        <a
          href="#milestone"
          aria-label="Scroll to scratch date card"
          className="inline-flex flex-col items-center gap-1 text-[11px] font-bold uppercase tracking-[0.2em] text-purple-200/80 hover:text-[#FFC83D] transition"
        >
          <span>Scroll Down</span>
          <ChevronDown className="w-4 h-4 animate-bounce" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
};
