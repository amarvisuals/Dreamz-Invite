import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useMotionProfile } from '../../animations/motionConfig';

export const DreamzInstituteCrest: React.FC<{ className?: string }> = ({ className = 'w-20 h-20' }) => (
  <div
    className={`relative rounded-full bg-white p-0.5 ring-2 ring-[#FFC83D]/85 shadow-[0_0_22px_rgba(255,200,61,0.38)] overflow-hidden ${className}`}
  >
    <img
      src="/images/dreamz-logo.png"
      alt="Dreamz Computer Institute Logo"
      className="w-full h-full object-contain rounded-full"
    />
  </div>
);

export const GoldMarqueeDivider: React.FC<{ light?: boolean }> = ({ light = false }) => (
  <div className="flex items-center justify-center gap-3 my-4" aria-hidden="true">
    <span className={`h-px w-12 sm:w-20 ${light ? 'bg-[#8C5B18]/40' : 'bg-[#FFC83D]/45'}`} />
    <span className="h-2 w-2 rotate-45 bg-[#FFC83D]" />
    <span className="h-1.5 w-1.5 rounded-full bg-[#FF3E7F]" />
    <span className="h-2 w-2 rotate-45 bg-[#FFC83D]" />
    <span className={`h-px w-12 sm:w-20 ${light ? 'bg-[#8C5B18]/40' : 'bg-[#FFC83D]/45'}`} />
  </div>
);

export const FloatingStageSparkles: React.FC = () => {
  const { prefersReduced, isMobile } = useMotionProfile();
  if (prefersReduced) return null;

  const items = isMobile ? 6 : 12;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-10 overflow-hidden">
      {Array.from({ length: items }).map((_, i) => {
        const left = `${6 + ((i * 19) % 88)}%`;
        const delay = (i % 5) * 1.4;
        const dur = 8 + (i % 4) * 2.2;
        return (
          <motion.span
            key={i}
            initial={{ y: '105vh', opacity: 0 }}
            animate={{ y: '-12vh', opacity: [0, 0.55, 0.55, 0] }}
            transition={{ duration: dur, delay, repeat: Infinity, ease: 'linear' }}
            style={{ left }}
            className={`absolute block h-1.5 w-1.5 rounded-full ${
              i % 2 === 0
                ? 'bg-[#FFC83D]/75 shadow-[0_0_8px_rgba(255,200,61,0.75)]'
                : 'bg-[#FF3E7F]/75 shadow-[0_0_8px_rgba(255,62,127,0.75)]'
            }`}
          />
        );
      })}
    </div>
  );
};

export const HeroPartyCanvas: React.FC<{ active: boolean }> = ({ active }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { prefersReduced, isMobile } = useMotionProfile();

  useEffect(() => {
    if (!active || prefersReduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const count = isMobile ? 14 : 28;
    const colors = ['#FFC83D', '#FF3E7F', '#38BDF8', '#FFFFFF'];
    const particles = Array.from({ length: count }).map((_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vy: 0.35 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.45,
      size: 2.5 + Math.random() * 3.5,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.04,
      color: colors[i % colors.length],
      alpha: 0.35 + Math.random() * 0.45,
    }));

    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.y -= p.vy;
        p.x += p.vx + Math.sin(p.y * 0.015) * 0.25;
        p.rot += p.vrot;
        if (p.y < -12) {
          p.y = canvas.height + 12;
          p.x = Math.random() * canvas.width;
        }
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [active, isMobile, prefersReduced]);

  if (prefersReduced) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 w-full h-full z-10"
    />
  );
};

export const PartyMarqueeTicker: React.FC = () => {
  const items = [
    'DREAMZ COMPUTER INSTITUTE',
    '10 YEAR CELEBRATION · ESTD 2016',
    'GRAND FEAST · 27TH DECEMBER 2026',
    'STAGE PROGRAM · MUSIC, DANCE & FUN',
    'NIRANJAN SIR GIFTED AMUL CON ICECREAM',
    'ENTRY FEE ₹250/-',
  ];
  const doubled = [...items, ...items];

  return (
    <div
      aria-hidden="true"
      className="w-full overflow-hidden border-y border-[#FFC83D]/35 bg-gradient-to-r from-[#2D0A45] via-[#6B1049] to-[#2D0A45] py-2.5"
    >
      <div className="marquee-track flex items-center gap-8 px-4 text-xs font-heading font-bold uppercase tracking-[0.2em] text-[#FFC83D]">
        {doubled.map((item, idx) => (
          <span key={idx} className="inline-flex items-center gap-8 shrink-0">
            <span>{item}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#FF3E7F]" />
          </span>
        ))}
      </div>
    </div>
  );
};
