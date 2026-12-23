import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Utensils } from 'lucide-react';
import { feastEventData } from '../../data/feastEventData';
import type { MenuCategoryItem } from '../../data/feastEventData.types';
import { DEFAULT_VIEWPORT, GALA_SPRINGS, useMotionProfile } from '../../animations/motionConfig';
import { GoldMarqueeDivider } from '../common/DreamzMotifs';

type FilterTab = 'all' | 'starters' | 'rice' | 'mains';

const TABS: { id: FilterTab; label: string }[] = [
  { id: 'all', label: 'Full Feast (10)' },
  { id: 'starters', label: 'Special Starters' },
  { id: 'rice', label: 'Veg Biryani & Rice' },
  { id: 'mains', label: 'Main Course' },
];

export const GrandFeastMenuSection: React.FC = () => {
  const { feastMenu } = feastEventData;
  const { prefersReduced } = useMotionProfile();
  const [activeTab, setActiveTab] = useState<FilterTab>('all');

  const filteredItems: MenuCategoryItem[] =
    activeTab === 'all'
      ? feastMenu.items
      : feastMenu.items.filter((item) => item.category === activeTab);

  return (
    <section
      id="feast-menu"
      aria-label="Grand Feast Menu"
      className="relative py-16 sm:py-24 px-4 sm:px-6 party-stage-bg text-white"
    >
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFC83D]/15 border border-[#FFC83D]/55 px-4 py-1 text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FFC83D]">
            <Utensils className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{feastMenu.eyebrow}</span>
          </span>

          <h2
            className="mt-3 font-display font-extrabold text-white"
            style={{ fontSize: 'var(--text-sec-title)', lineHeight: 1.1 }}
          >
            {feastMenu.heading}
          </h2>
          <p className="mt-2 font-sans text-sm sm:text-base text-purple-100/85">
            {feastMenu.subtext}
          </p>
          <GoldMarqueeDivider />
        </div>

        {/* Banquet Hero Spread Card */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={DEFAULT_VIEWPORT}
          transition={GALA_SPRINGS.reveal(0, 0.85)}
          className="mt-8 overflow-hidden rounded-[28px] bg-[#150A2B] party-neon-card"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 aspect-[16/10] lg:aspect-auto lg:h-[340px] overflow-hidden">
              <img
                src={feastMenu.spreadImage}
                alt="Royal Indian and Indo-Chinese Grand Feast banquet spread"
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="lg:col-span-5 p-6 sm:p-8 text-white">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FF3E7F]">
                Featured Feast Lineup
              </p>
              <h3 className="mt-2 font-heading font-extrabold text-2xl sm:text-3xl text-white">
                Special Starters, Royal Biryani & Main Course
              </h3>
              <p className="mt-3 font-sans text-sm text-purple-100/85 leading-relaxed">
                From crispy <strong className="text-[#FFC83D]">Special Gupchup</strong> and{' '}
                <strong className="text-[#FFC83D]">Manchurian</strong> to aromatic{' '}
                <strong className="text-[#FFC83D]">Veg Biryani</strong>,{' '}
                <strong className="text-[#FFC83D]">Chilli Chicken</strong>,{' '}
                <strong className="text-[#FFC83D]">Mushroom Chilli</strong>, and{' '}
                <strong className="text-[#FFC83D]">Kashmiri Aloo</strong>.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Interactive Category Tabs */}
        <div className="mt-9 flex flex-wrap items-center justify-center gap-2.5" role="tablist" aria-label="Filter feast menu">
          {TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] px-5 py-2 rounded-full font-heading text-xs sm:text-sm font-bold tracking-wide transition cursor-pointer ${
                  selected
                    ? 'bg-gradient-to-r from-[#FF3E7F] to-[#FFC83D] text-[#090617] shadow-lg'
                    : 'bg-[#150A2B] text-white border border-[#FFC83D]/45 hover:bg-[#2B1252]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Staggered Dish Grid */}
        <motion.div layout className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                layout
                key={item.id}
                initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.16) }}
                whileHover={prefersReduced ? undefined : { y: -4 }}
                className={`rounded-2xl p-5 border transition ${
                  item.highlight
                    ? 'bg-[#1D0D3B] border-[#FFC83D]/65 shadow-[0_10px_28px_rgba(255,200,61,0.12)]'
                    : 'bg-[#140928] border-[#FFC83D]/35'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-purple-100">
                    <span
                      aria-hidden="true"
                      className={`inline-block w-2.5 h-2.5 rounded-sm border ${
                        item.diet === 'veg'
                          ? 'border-emerald-400 bg-emerald-500'
                          : 'border-rose-400 bg-rose-500'
                      }`}
                    />
                    {item.diet === 'veg' ? 'Veg' : 'Non-Veg'}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#FFC83D]">
                    {item.category === 'starters'
                      ? 'Starter'
                      : item.category === 'rice'
                        ? 'Rice Highlight'
                        : 'Main Course'}
                  </span>
                </div>

                <h3 className="mt-2 font-heading font-extrabold text-lg sm:text-xl text-white">
                  {item.name}
                </h3>
                <p className="mt-1 font-sans text-xs sm:text-sm text-purple-100/80 leading-relaxed">
                  {item.note}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
