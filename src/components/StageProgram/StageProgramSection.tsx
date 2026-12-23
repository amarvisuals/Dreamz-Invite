import React from 'react';
import { motion } from 'framer-motion';
import { Mic, Music2, Sparkles } from 'lucide-react';
import { feastEventData } from '../../data/feastEventData';
import { DEFAULT_VIEWPORT, GALA_SPRINGS, useMotionProfile } from '../../animations/motionConfig';

const ActIcon: React.FC<{ icon: 'mic' | 'music' | 'sparkles' }> = ({ icon }) => {
  if (icon === 'mic') return <Mic className="w-6 h-6 text-[#090617]" aria-hidden="true" />;
  if (icon === 'music') return <Music2 className="w-6 h-6 text-[#090617]" aria-hidden="true" />;
  return <Sparkles className="w-6 h-6 text-[#090617]" aria-hidden="true" />;
};

export const StageProgramSection: React.FC = () => {
  const { stageProgram } = feastEventData;
  const { prefersReduced } = useMotionProfile();

  return (
    <section
      id="stage"
      aria-label="Stage Program with Music, Dance and Fun"
      className="relative py-16 sm:py-22 px-4 sm:px-6 party-velvet-bg text-white"
    >
      <div className="mx-auto max-w-5xl text-center">
        <span className="inline-block rounded-full bg-[#FF3E7F]/20 border border-[#FF3E7F]/60 px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FF3E7F]">
          {stageProgram.eyebrow}
        </span>
        <h2
          className="mt-3 font-display font-extrabold text-white"
          style={{ fontSize: 'var(--text-sec-title)', lineHeight: 1.1 }}
        >
          {stageProgram.heading}
        </h2>
        <p className="mt-2 font-sans text-sm sm:text-base text-purple-100/85">
          {stageProgram.subtext}
        </p>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {stageProgram.acts.map((act, idx) => (
            <motion.article
              key={act.id}
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={prefersReduced ? undefined : { y: -6, transition: { duration: 0.2 } }}
              viewport={DEFAULT_VIEWPORT}
              transition={GALA_SPRINGS.reveal(idx * 0.12, 0.78)}
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
              }}
              style={{
                backgroundImage:
                  'radial-gradient(280px circle at var(--mx, 50%) var(--my, 0%), rgba(255, 200, 61, 0.14), transparent 70%), linear-gradient(180deg, #230E44 0%, #120726 100%)',
              }}
              className="rounded-[24px] p-6 sm:p-7 text-left party-neon-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5">
                  <motion.div
                    whileHover={prefersReduced ? undefined : { rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.45 }}
                    className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FFC83D] to-[#FF3E7F] flex items-center justify-center shadow-[0_0_20px_rgba(255,200,61,0.35)]"
                  >
                    <ActIcon icon={act.icon} />
                  </motion.div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-end gap-0.5 h-4" aria-hidden="true">
                      <span className="w-1 h-full rounded bg-[#FFC83D] audio-bar-1" />
                      <span className="w-1 h-full rounded bg-[#FF3E7F] audio-bar-2" />
                      <span className="w-1 h-full rounded bg-[#FFC83D] audio-bar-3" />
                    </span>
                    <span className="rounded-full bg-[#090617] border border-[#FFC83D]/50 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-[#FFC83D]">
                      {act.tag}
                    </span>
                  </div>
                </div>

                <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white">
                  {act.title}
                </h3>
                <p className="mt-1 font-sans text-sm font-semibold text-[#FFC83D]">
                  {act.subtitle}
                </p>
                <p className="mt-3 font-sans text-sm leading-relaxed text-purple-100/85">
                  {act.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
