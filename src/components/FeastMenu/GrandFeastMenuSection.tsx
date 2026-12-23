import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles, Utensils } from 'lucide-react';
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

const categoryLabel = (category: MenuCategoryItem['category']) =>
  category === 'starters'
    ? 'Special Starter'
    : category === 'rice'
      ? 'Rice Highlight'
      : 'Main Course';

export const GrandFeastMenuSection: React.FC = () => {
  const { feastMenu } = feastEventData;
  const { prefersReduced } = useMotionProfile();
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [slideIndex, setSlideIndex] = useState(0);
  const [autoSlide, setAutoSlide] = useState(true);
  const [isPausedOnHover, setIsPausedOnHover] = useState(false);

  const filteredItems: MenuCategoryItem[] =
    activeTab === 'all'
      ? feastMenu.items
      : feastMenu.items.filter((item) => item.category === activeTab);

  const safeSlideIndex = slideIndex % Math.max(filteredItems.length, 1);
  const activeDish = filteredItems[safeSlideIndex] ?? feastMenu.items[0];

  useEffect(() => {
    setSlideIndex(0);
  }, [activeTab]);

  useEffect(() => {
    if (!autoSlide || isPausedOnHover || prefersReduced || filteredItems.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % filteredItems.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [autoSlide, isPausedOnHover, prefersReduced, filteredItems.length]);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % filteredItems.length);
  };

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

        {/* Premium Auto-Sliding Dish Showcase Carousel */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={DEFAULT_VIEWPORT}
          transition={GALA_SPRINGS.reveal(0, 0.85)}
          onMouseEnter={() => setIsPausedOnHover(true)}
          onMouseLeave={() => setIsPausedOnHover(false)}
          className="mt-8 overflow-hidden rounded-[28px] bg-[#150A2B] party-neon-card"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Sliding Dish Photo */}
            <div className="lg:col-span-7 relative aspect-[4/3] lg:aspect-auto lg:h-[360px] overflow-hidden bg-[#0D061C]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeDish.id}
                  src={activeDish.image}
                  alt={activeDish.name}
                  initial={prefersReduced ? false : { opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D061C]/90 via-transparent to-[#0D061C]/30"
              />

              {/* Top-left Course & Diet Pills */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#090617]/80 backdrop-blur-md border border-[#FFC83D]/55 px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#FFC83D]">
                  <Sparkles className="w-3 h-3" aria-hidden="true" />
                  {categoryLabel(activeDish.category)}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#090617]/80 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                  <span
                    aria-hidden="true"
                    className={`inline-block w-2 h-2 rounded-sm ${
                      activeDish.diet === 'veg' ? 'bg-emerald-400' : 'bg-rose-400'
                    }`}
                  />
                  {activeDish.diet === 'veg' ? 'Veg' : 'Non-Veg'}
                </span>
              </div>

              {/* Bottom Dish Counter */}
              <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[11px] font-bold tracking-[0.16em] uppercase text-purple-100/90">
                <span>
                  Dish {safeSlideIndex + 1} of {filteredItems.length}
                </span>
                <span className="text-[#FFC83D]">
                  {autoSlide && !prefersReduced ? 'Auto-Sliding Live' : 'Slider Paused'}
                </span>
              </div>
            </div>

            {/* Dish Story & Slider Controls */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between text-white">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#FF3E7F]">
                  Featured Feast Spotlight
                </p>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDish.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h3 className="mt-2 font-heading font-extrabold text-2xl sm:text-3xl text-white">
                      {activeDish.name}
                    </h3>
                    <p className="mt-2.5 font-sans text-sm sm:text-base text-purple-100/85 leading-relaxed">
                      {activeDish.note}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Slider Navigation + Auto-Slide Toggle */}
              <div className="mt-6 pt-5 border-t border-[#FFC83D]/20">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous dish"
                      className="h-11 w-11 rounded-full bg-[#24124A] border border-[#FFC83D]/45 flex items-center justify-center text-[#FFC83D] hover:bg-[#341A69] transition cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next dish"
                      className="h-11 w-11 rounded-full bg-[#24124A] border border-[#FFC83D]/45 flex items-center justify-center text-[#FFC83D] hover:bg-[#341A69] transition cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setAutoSlide((v) => !v)}
                    aria-pressed={autoSlide}
                    className="min-h-[44px] inline-flex items-center gap-2 rounded-full bg-[#24124A] border border-[#FFC83D]/45 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.14em] text-[#FFC83D] hover:bg-[#341A69] transition cursor-pointer"
                  >
                    {autoSlide ? (
                      <>
                        <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Pause Slide</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Auto Slide</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Clickable Dot Indicators */}
                <div className="mt-4 flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Dish slides">
                  {filteredItems.map((item, idx) => {
                    const isCurrent = idx === safeSlideIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-label={`View ${item.name}`}
                        aria-selected={isCurrent}
                        onClick={() => setSlideIndex(idx)}
                        className={`h-2 rounded-full transition-all cursor-pointer ${
                          isCurrent
                            ? 'w-7 bg-gradient-to-r from-[#FF3E7F] to-[#FFC83D]'
                            : 'w-2 bg-white/25 hover:bg-white/50'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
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

        {/* Staggered Dish Grid with Individual Dish Photos */}
        <motion.div layout className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => {
              const isSpotlight = item.id === activeDish.id;
              return (
                <motion.button
                  layout
                  type="button"
                  key={item.id}
                  onClick={() => setSlideIndex(idx)}
                  initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.16) }}
                  whileHover={prefersReduced ? undefined : { y: -4 }}
                  className={`group text-left overflow-hidden rounded-2xl border transition cursor-pointer ${
                    isSpotlight
                      ? 'bg-[#210F44] border-[#FFC83D] shadow-[0_12px_32px_rgba(255,200,61,0.22)]'
                      : item.highlight
                        ? 'bg-[#1D0D3B] border-[#FFC83D]/60 shadow-[0_10px_28px_rgba(255,200,61,0.1)]'
                        : 'bg-[#140928] border-[#FFC83D]/35'
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#0D061C]">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#140928] via-transparent to-transparent"
                    />
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#090617]/80 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-purple-100">
                        <span
                          aria-hidden="true"
                          className={`inline-block w-2 h-2 rounded-sm ${
                            item.diet === 'veg' ? 'bg-emerald-400' : 'bg-rose-400'
                          }`}
                        />
                        {item.diet === 'veg' ? 'Veg' : 'Non-Veg'}
                      </span>
                      <span className="rounded-full bg-[#090617]/80 backdrop-blur-sm px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#FFC83D]">
                        {categoryLabel(item.category)}
                      </span>
                    </div>
                  </div>

                  <div className="p-4 sm:p-5">
                    <h3 className="font-heading font-extrabold text-lg sm:text-xl text-white">
                      {item.name}
                    </h3>
                    <p className="mt-1 font-sans text-xs sm:text-sm text-purple-100/80 leading-relaxed">
                      {item.note}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
