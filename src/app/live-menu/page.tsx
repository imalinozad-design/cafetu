"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { menuCategories } from "@/lib/menu-data";
import { Coffee, CupSoda, CakeSlice, UtensilsCrossed, Clock, ArrowRight, Pause, Play } from "lucide-react";

const categoryIconsLarge: Record<string, React.ReactNode> = {
  "hot-drinks": <Coffee className="w-6 h-6 md:w-8 md:h-8" />,
  "cold-drinks": <CupSoda className="w-6 h-6 md:w-8 md:h-8" />,
  "food": <UtensilsCrossed className="w-6 h-6 md:w-8 md:h-8" />,
  "desserts": <CakeSlice className="w-6 h-6 md:w-8 md:h-8" />,
};

const categoryIconsSmall: Record<string, React.ReactNode> = {
  "hot-drinks": <Coffee className="w-5 h-5 md:w-7 md:h-7" />,
  "cold-drinks": <CupSoda className="w-5 h-5 md:w-7 md:h-7" />,
  "food": <UtensilsCrossed className="w-5 h-5 md:w-7 md:h-7" />,
  "desserts": <CakeSlice className="w-5 h-5 md:w-7 md:h-7" />,
};

const SLIDE_INTERVAL = 30000; // 30 seconds

export default function LiveMenuPage() {
  const [currentTime, setCurrentTime] = useState("");
  const [activeCategory, setActiveCategory] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  // Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("fa-IR", {
          hour: "2-digit",
          minute: "2-digit",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Auto-slide between categories
  useEffect(() => {
    if (!isPlaying) return;

    let currentProgress = 0;

    const progressInterval = setInterval(() => {
      const increment = 100 / (SLIDE_INTERVAL / 100);
      currentProgress += increment;
      if (currentProgress >= 100) currentProgress = 100;
      setProgress(currentProgress);
    }, 100);

    const slideTimeout = setTimeout(() => {
      setActiveCategory((prev) => (prev + 1) % menuCategories.length);
    }, SLIDE_INTERVAL);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(slideTimeout);
    };
  }, [activeCategory, isPlaying]);

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const goToCategory = useCallback((index: number) => {
    setActiveCategory(index);
    setProgress(0);
  }, []);

  const currentCategory = menuCategories[activeCategory];

  return (
    <div className="min-h-screen bg-[#FDF8F0] text-[#3E2723] flex flex-col" dir="rtl">
      {/* ───── Header ───── */}
      <header className="relative bg-gradient-to-l from-[#2C1B14] via-[#3E2723] to-[#4A322A] px-4 sm:px-6 shadow-xl overflow-hidden">
        {/* Gold line at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-l from-transparent via-[#D4B896]/40 to-transparent" />

        <div className="max-w-7xl mx-auto flex items-center justify-between relative z-10 py-2 sm:py-3 md:py-4">
          {/* Right side: Logo + Live badge */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="flex items-center">
              <span
                className="text-2xl sm:text-3xl md:text-4xl font-nastaliq text-[#D4B896] leading-none"
              >
                تُ
              </span>
            </div>
            <div className="hidden sm:block h-8 md:h-10 w-px bg-gradient-to-b from-transparent via-[#D4B896]/25 to-transparent" />
            <div className="hidden sm:flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-md shadow-red-500/50" />
              <span className="text-white text-xs md:text-sm font-medium">پخش زنده</span>
            </div>
          </div>

          {/* Center: Clock */}
          <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2">
            <Clock className="w-4 h-4 md:w-5 md:h-5 text-white/70" />
            <span className="text-lg sm:text-xl md:text-2xl font-bold text-white tabular-nums" dir="ltr">
              {currentTime}
            </span>
          </div>

          {/* Left side: Back button */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/"
              className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white px-3 py-1.5 sm:px-4 sm:py-2 md:px-5 md:py-2.5 rounded-xl text-xs sm:text-sm md:text-base font-medium transition-all duration-300 border border-white/15 hover:border-white/30 backdrop-blur-sm"
            >
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5" />
              <span className="hidden sm:inline">بازگشت به سایت</span>
              <span className="sm:hidden">بازگشت</span>
            </Link>
          </div>
        </div>
      </header>

      {/* ───── Category Icons Bar (icon only) ───── */}
      <div className="bg-white/80 border-b border-[#D4B896]/15 px-4 md:px-10 py-3 md:py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
          {/* Icon tabs */}
          <div className="flex items-center gap-3 md:gap-4">
            {menuCategories.map((category, index) => (
              <button
                key={category.id}
                onClick={() => goToCategory(index)}
                className={`relative flex items-center justify-center w-11 h-11 md:w-14 md:h-14 rounded-2xl transition-all duration-400 cursor-pointer ${
                  activeCategory === index
                    ? "bg-[#8B5E3C] text-white shadow-lg shadow-[#8B5E3C]/30 scale-110"
                    : "bg-[#F5EDE0] text-[#8B5E3C]/60 hover:bg-[#D4B896]/30 hover:text-[#8B5E3C] hover:scale-105"
                }`}
                aria-label={category.title}
              >
                {activeCategory === index ? categoryIconsLarge[category.id] : categoryIconsSmall[category.id]}
                {/* Active dot indicator */}
                {activeCategory === index && (
                  <motion.div
                    layoutId="activeDot"
                    className="absolute -bottom-1.5 w-2 h-2 rounded-full bg-[#D4B896]"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Play/Pause + Progress */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2.5">
              <div className="w-24 md:w-40 h-2 bg-[#D4B896]/15 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-l from-[#8B5E3C] to-[#D4B896] rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <span className="text-[10px] md:text-xs text-[#5D4037]/30 tabular-nums font-medium min-w-[28px] text-center">
                {Math.floor(progress)}٪
              </span>
            </div>
            <button
              onClick={togglePlay}
              className={`p-2.5 md:p-3 rounded-xl transition-all duration-300 cursor-pointer ${
                isPlaying
                  ? "bg-[#8B5E3C]/10 hover:bg-[#8B5E3C]/20 text-[#8B5E3C]"
                  : "bg-[#8B5E3C] text-white shadow-md shadow-[#8B5E3C]/20"
              }`}
              aria-label={isPlaying ? "توقف اسلاید" : "پخش اسلاید"}
            >
              {isPlaying ? <Pause className="w-4 h-4 md:w-5 md:h-5" /> : <Play className="w-4 h-4 md:w-5 md:h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ───── Menu Content (Animated) ───── */}
      <main className="flex-1 px-4 md:px-10 py-6 md:py-10 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentCategory.id}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 md:gap-4 mb-5 md:mb-7">
                <div className="flex items-center gap-2.5 md:gap-3 bg-gradient-to-l from-[#8B5E3C] to-[#6D4930] text-white px-5 py-2.5 md:px-7 md:py-3.5 rounded-2xl shadow-lg shadow-[#8B5E3C]/25">
                  <span className="text-[#D4B896]">{categoryIconsLarge[currentCategory.id]}</span>
                  <h2 className="text-lg md:text-2xl font-bold">{currentCategory.title}</h2>
                </div>
                <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#8B5E3C]/20 to-transparent" />
              </div>

              {/* Items Grid — 3 per row */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 md:gap-3">
                {currentCategory.items.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                    className="flex items-center justify-between bg-white border border-[#D4B896]/20 rounded-xl px-3.5 py-3 md:px-5 md:py-3.5 shadow-sm hover:shadow-md hover:border-[#8B5E3C]/25 transition-all duration-200"
                  >
                    <span className="text-sm md:text-lg font-bold text-[#3E2723] truncate ml-2">
                      {item.name}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <span className="text-sm md:text-lg font-black text-[#8B5E3C]">
                        {item.price}
                      </span>
                      <span className="text-[9px] md:text-xs text-[#8B5E3C]/35 font-medium">
                        تومان
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* ───── Footer ───── */}
      <footer className="relative bg-gradient-to-l from-[#2C1B14] via-[#3E2723] to-[#4A322A] px-6 md:px-10 py-4 md:py-5">
        {/* Gold line at top */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-l from-transparent via-[#D4B896]/30 to-transparent" />
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs md:text-sm text-[#E8D5C0]/90">
          <div className="flex items-center gap-4">
            <p>تهران، خیابان ولیعصر، خیابان میرزای شیرازی، پلاک ۲۴</p>
            <span className="hidden sm:inline text-[#E8D5C0]/30">|</span>
            <p>شماره تماس: ۰۲۱-۸۸۷۷۶۶۵۵</p>
          </div>
          <p>طراحی شده توسط <span className="text-[#D4B896]">علی نوزاد</span></p>
        </div>
      </footer>
    </div>
  );
}
