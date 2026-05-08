"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Coffee,
  CupSoda,
  CakeSlice,
  UtensilsCrossed,
  MapPin,
  Phone,
  Clock,
  Instagram,
  ChevronDown,
  ChevronUp,
  Menu,
  X,
  Monitor,
  Quote,
} from "lucide-react";
import { menuCategories } from "@/lib/menu-data";
import type { MenuItem, MenuCategory } from "@/lib/menu-data";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

/* ─────────── Icon Map ─────────── */

const categoryIconMap: Record<string, React.ReactNode> = {
  "hot-drinks": <Coffee className="w-4 h-4 sm:w-5 sm:h-5" />,
  "cold-drinks": <CupSoda className="w-4 h-4 sm:w-5 sm:h-5" />,
  "food": <UtensilsCrossed className="w-4 h-4 sm:w-5 sm:h-5" />,
  "desserts": <CakeSlice className="w-4 h-4 sm:w-5 sm:h-5" />,
};

/* ─────────── Coffee of the Day Data ─────────── */

const featuredDrinks = [
  { name: "کاپوچینو", desc: "ترکیبی هارمونیک از اسپرسو و شیر کف‌دار با آرت روی فوم", price: "۵۵,۰۰۰", image: "/cafe/cappuccino.png", badge: "پرفروش‌ترین" },
  { name: "موکا", desc: "ادغام شکلات بلژیکی با اسپرسو و شیر، تزئین شده با خامه", price: "۶۵,۰۰۰", image: "/cafe/mocha.png", badge: "ویژه امروز" },
  { name: "تیرامیسو", desc: "لایه‌های بیسکویت آغشته به اسپرسو و کرم ماسکارپونه", price: "۷۵,۰۰۰", image: "/cafe/tiramisu.png", badge: "پیشنهاد باریستا" },
  { name: "لاته", desc: "اسپرسوی ملایم با شیر فراوان و فوم ابریشمی", price: "۵۵,۰۰۰", image: "/cafe/latte.png", badge: "محبوب‌ترین" },
  { name: "شکلات داغ", desc: "شکلات داغ غلیظ با مارشمالو و پودر کاکائو", price: "۶۰,۰۰۰", image: "/cafe/hot-chocolate.png", badge: "فصل زمستان" },
];

/* ─────────── Quote of the Day Data ─────────── */

const quotes = [
  { text: "قهوه تنها یک نوشیدنی نیست؛ یک لحظه آرامش است که در دل هرج‌ومرج روز می‌درخشد.", author: "ناشناس" },
  { text: "هر فنجان قهوه، داستانی از سرزمینی دوردست است که به لبانتان سفر می‌کند.", author: "ناشناس" },
  { text: "در سکوت کافه، قهوه و فکر به هم می‌رسند و زیباترین لحظات زندگی شکل می‌گیرند.", author: "ناشناس" },
  { text: "آرامش مانند قهوه است؛ باید صبور باشید تا طعمش را بچشید.", author: "ناشناس" },
  { text: "یک فنجان قهوه خوب، می‌تواند دنیا را برای یک لحظه زیباتر کند.", author: "ناشناس" },
  { text: "قهوه نشانه‌ای است که می‌گوید: «یک لحظه مکث کن و به خودت فضا بده.»", author: "ناشناس" },
];

/* ─────────── FAQ Data ─────────── */

const faqItems = [
  { q: "ساعات کاری کافه تُ چیست؟", a: "شنبه تا چهارشنبه از ساعت ۸ صبح تا ۱۱ شب و پنج‌شنبه و جمعه از ساعت ۹ صبح تا ۱۲ شب در خدمت شما هستیم." },
  { q: "آیا امکان رزرو میز وجود دارد؟", a: "بله! شما می‌توانید از طریق تماس تلفنی با شماره ۰۲۱-۸۸۷۷۶۶۵۵ یا پیج اینستاگرام ما (@cafe.to) میز خود را رزرو کنید." },
  { q: "آیا کافه پارکینگ دارد؟", a: "بله، کافه تُ دارای پارکینگ اختصاصی برای مشتریان است. همچنین در خیابان‌های اطراف نیز فضای پارک عمومی موجود است." },
  { q: "آیا امکان سفارش آنلاین یا ارسال وجود دارد؟", a: "در حال حاضر امکان سفارش آنلاین از طریق اینستاگرام و واتساپ فراهم است و تحویل در محدوده اطراف کافه انجام می‌شود." },
  { q: "آیا کافه برای مهمانی‌های خصوصی قابل رزرو است؟", a: "بله! بخش ویژه‌ای از کافه برای مهمانی‌های خصوصی، تولد و جلسات کاری قابل رزرو است. برای هماهنگی با ما تماس بگیرید." },
  { q: "آیا نوشیدنی‌های گیاهی و رژیمی موجود است؟", a: "بله، ما انواع نوشیدنی‌ها با شیر بادام، شیر سویا و شیر نارگیل و همچنین دمنوش‌های گیاهی در منو داریم." },
];

/* ─────────── Navigation ─────────── */

const navItems = [
  { id: "hero", label: "خانه" },
  { id: "about", label: "درباره ما" },
  { id: "coffee-day", label: "قهوه روز" },
  { id: "menu", label: "منو" },
  { id: "faq", label: "سوالات متداول" },
  { id: "footer", label: "تماس" },
];

/* ─────────── Reusable Components ─────────── */

function SectionDivider({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-4 py-3 sm:py-4">
      <span className={`h-px w-10 sm:w-16 ${light ? "bg-[#D4B896]/30" : "bg-[#8B5E3C]/30"}`} />
      <span className={`text-lg sm:text-2xl ${light ? "text-[#D4B896]" : "text-[#8B5E3C]"}`}>✦</span>
      <span className={`h-px w-10 sm:w-16 ${light ? "bg-[#D4B896]/30" : "bg-[#8B5E3C]/30"}`} />
    </div>
  );
}

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-xl sm:rounded-2xl shadow-sm hover:shadow-2xl hover:shadow-[#8B5E3C]/15 transition-all duration-500 cursor-pointer aspect-square"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Square Image */}
      <motion.img
        src={item.image}
        alt={item.name}
        className="w-full h-full object-cover"
        animate={{ scale: isHovered ? 1.08 : 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      />

      {/* Dark Gradient Overlay - always visible */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#3E2723]/95 via-[#3E2723]/40 to-[#3E2723]/10" />

      {/* Hover extra overlay */}
      <motion.div
        className="absolute inset-0 bg-[#3E2723]/20"
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />

      {/* Price Badge */}
      <div className="absolute top-2 left-2 sm:top-3 sm:left-3 bg-[#8B5E3C]/90 backdrop-blur-sm text-white px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold shadow-lg">
        {item.price} تومان
      </div>

      {/* Text Content overlaid on image */}
      <div className="absolute bottom-0 right-0 left-0 p-3 sm:p-4 md:p-5">
        <h3 className="text-sm sm:text-base md:text-lg font-bold text-white mb-1 sm:mb-1.5 drop-shadow-lg">
          {item.name}
        </h3>
        <p className={`text-white/70 text-[10px] sm:text-xs md:text-sm leading-relaxed transition-all duration-300 ${isHovered ? 'opacity-100 max-h-20' : 'opacity-0 max-h-0 overflow-hidden sm:opacity-100 sm:max-h-20'}`}>
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

/* ─────────── Decorative Pattern ─────────── */

function PersianPattern() {
  return (
    <svg
      className="absolute inset-0 w-full h-full opacity-[0.03] pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern id="persian-pattern" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
          <path d="M30 0L60 30L30 60L0 30Z" fill="none" stroke="#8B5E3C" strokeWidth="1" />
          <circle cx="30" cy="30" r="8" fill="none" stroke="#8B5E3C" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#persian-pattern)" />
    </svg>
  );
}

/* ─────────── Main Page ─────────── */

export default function CafePage() {
  const [activeSection, setActiveSection] = useState("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  /* Scroll spy */
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 50);
      setShowBackToTop(scrollY > 600);

      const sectionIds = ["hero", "about", "coffee-day", "menu", "quote", "faq", "footer"];

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 200) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = useCallback((id: string) => {
    // Close mobile menu first
    setMobileMenuOpen(false);

    // Use setTimeout to wait for mobile menu to close and DOM to settle
    setTimeout(() => {
      const el = document.getElementById(id);
      const navEl = navRef.current;
      if (el) {
        const navHeight = navEl ? navEl.offsetHeight : 80;
        const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
        window.scrollTo({ top, behavior: "smooth" });
      }
    }, 100);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      {/* ───── Navigation ───── */}
      <motion.nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#3E2723]/95 backdrop-blur-md shadow-lg py-2 sm:py-3"
            : "bg-transparent py-3 sm:py-5"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-3 items-center">
          {/* Logo - Right side (RTL) */}
          <div className="flex justify-start items-center">
            <button onClick={() => scrollTo("hero")} className="flex items-center gap-2 cursor-pointer group min-h-[44px] min-w-[44px]">
              {/* Desktop: always visible */}
              <span
                className={`hidden md:block text-2xl sm:text-3xl md:text-4xl transition-colors duration-300 font-nastaliq leading-none ${
                  scrolled ? "text-[#D4B896]" : "text-white"
                }`}
              >
                تُ
              </span>
              {/* Mobile: "تُ" when not scrolled, "کافه تُ" when scrolled */}
              <motion.span
                className="md:hidden text-lg font-nastaliq leading-none text-white"
                animate={scrolled ? { opacity: 0, position: 'absolute' } : { opacity: 1, position: 'relative' }}
                transition={{ duration: 0.2 }}
              >
                تُ
              </motion.span>
              <motion.span
                className="md:hidden text-2xl font-nastaliq leading-none text-[#D4B896]"
                initial={{ opacity: 0, x: -10 }}
                animate={scrolled ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
                transition={{ duration: 0.3 }}
              >
                کافه تُ
              </motion.span>
            </button>
          </div>

          {/* Center - Desktop Nav */}
          <div className="flex items-center justify-center">
            <div className="hidden md:flex items-center justify-center gap-1 lg:gap-1.5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`px-2.5 lg:px-3 py-1.5 lg:py-2 rounded-full text-[12px] lg:text-[13px] font-medium transition-all duration-300 cursor-pointer min-h-[36px] lg:min-h-[40px] whitespace-nowrap ${
                    activeSection === item.id
                      ? scrolled
                        ? "bg-[#8B5E3C] text-white shadow-md shadow-[#8B5E3C]/30"
                        : "bg-white/20 text-white backdrop-blur-sm"
                      : scrolled
                      ? "text-[#FDF8F0]/70 hover:text-[#FDF8F0] hover:bg-white/10"
                      : "text-white/70 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Left side (RTL) - Desktop: Live Menu / Mobile: Menu btn */}
          <div className="flex items-center justify-end gap-2">
            {/* Desktop: Live Menu Button */}
            <Link
              href="/live-menu"
              className="hidden md:flex px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 min-h-[44px] items-center gap-1.5 cursor-pointer bg-[#8B5E3C]/20 hover:bg-[#8B5E3C] text-[#D4B896] hover:text-white border border-[#8B5E3C]/40 hover:border-[#8B5E3C]"
            >
              <Monitor className="w-4 h-4" />
              منوی تلویزیونی
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2.5 rounded-xl cursor-pointer transition-all duration-300 min-h-[44px] min-w-[44px] flex items-center justify-center ${
                mobileMenuOpen
                  ? "bg-[#8B5E3C] text-white shadow-lg shadow-[#8B5E3C]/30"
                  : scrolled
                  ? "text-[#FDF8F0] hover:bg-white/10"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label={mobileMenuOpen ? "بستن منو" : "باز کردن منو"}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-[#3E2723]/95 backdrop-blur-md overflow-hidden"
            >
              <div className="px-4 py-3 flex flex-col gap-1.5">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className={`px-4 py-3.5 rounded-xl text-right font-medium transition-colors cursor-pointer min-h-[48px] text-base ${
                      activeSection === item.id
                        ? "bg-[#8B5E3C] text-white"
                        : "text-[#FDF8F0]/70 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <Link
                  href="/live-menu"
                  className="px-4 py-3.5 rounded-xl text-right font-medium transition-colors cursor-pointer min-h-[48px] text-base flex items-center gap-2 text-[#D4B896] hover:text-white hover:bg-[#8B5E3C]/50"
                >
                  <Monitor className="w-4 h-4" />
                  منوی تلویزیونی
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ───── Hero Section ───── */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/cafe/hero.png"
            alt="فضای داخلی کافه تُ"
            className="w-full h-full object-cover"
          />
          {/* Vignette + Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#3E2723]/60 via-[#3E2723]/40 to-[#3E2723]/80" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_50%,#3E2723_100%)] opacity-40" />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center px-5 sm:px-6 max-w-3xl mx-auto">
          <motion.h1
            className="text-[64px] sm:text-[100px] md:text-[140px] lg:text-[160px] text-[#FDF8F0] mb-2 drop-shadow-2xl leading-none font-nastaliq"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            کافه تُ
          </motion.h1>

          <motion.p
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-[#FDF8F0] mb-3 sm:mb-4 font-bold tracking-wide"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            خوش آمدید به خانه‌تان
          </motion.p>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-[#D4B896] max-w-xl mx-auto leading-relaxed font-semibold"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            اینجا فضایی است که برای شما ساخته شده؛ برای آرامش، برای لذت، برای خودتان
          </motion.p>

          <motion.button
            onClick={() => scrollTo("menu")}
            className="mt-8 sm:mt-10 md:mt-12 inline-flex items-center gap-2 sm:gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white px-7 py-3.5 sm:px-10 sm:py-4 rounded-2xl text-base sm:text-lg font-medium transition-all duration-300 hover:shadow-2xl cursor-pointer border-2 border-white/25 hover:border-white/50 min-h-[48px] group"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <Coffee className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform duration-300" />
            مشاهده منو
          </motion.button>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-6 sm:bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center gap-1.5 sm:gap-2 text-[#D4B896]/50">
            <span className="text-[10px] sm:text-xs">اسکرول کنید</span>
            <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
        </motion.div>
      </section>

      {/* ───── About Section ───── */}
      <section
        id="about"
        className="relative py-16 sm:py-24 md:py-32 bg-[#FDF8F0] overflow-hidden"
      >
        <PersianPattern />

        {/* Watermark Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
          <span className="text-[180px] sm:text-[250px] md:text-[300px] leading-none font-nastaliq text-[#3E2723]">کافه تُ</span>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionDivider />
            <h2 className="text-[28px] sm:text-4xl md:text-5xl font-bold text-[#3E2723] mb-6 sm:mb-8 font-nastaliq">
              داستان کافه تُ
            </h2>
          </motion.div>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-[#5D4037]/80 leading-relaxed sm:leading-loose mb-6 sm:mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            «کافه تُ» تنها نام یک کافه نیست؛ «کافه تُ» یعنی «شما». نامی که از دل فرهنگ
            ایرانی برخاسته و نویدبخش فضایی است که در آن، شما مهم‌ترین هستید.
            ما باور داریم هر فنجان قهوه، هر تکه شیرینی و هر لحظه‌ای که در کافه تُ سپری کنید، باید داستانی از ارتباط صمیمی و آرامش را روایت کند.
          </motion.p>

          <motion.p
            className="text-base sm:text-lg md:text-xl text-[#5D4037]/80 leading-relaxed sm:leading-loose mb-10 sm:mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            در کافه تُ، سنت و مدرنیته در آغوش هم هستند. از معماری فضا که الهام‌گرفته
            از خانه‌های قدیمی تهران است تا نوشیدنی‌هایی که با ذوق و وسواس تهیه
            می‌شوند — همه و همه برای اینکه لحظه‌ای از روز را به خودتان اختصاص
            دهید و بچشید طعم آرامش را.
          </motion.p>

          <motion.div
            className="flex flex-wrap justify-center gap-6 sm:gap-10 md:gap-16 mt-8 sm:mt-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {[
              { number: "۱۲+", label: "نوشیدنی دست‌ساز" },
              { number: "۸+", label: "دسر خانگی" },
              { number: "۱۰۰٪", label: "محصول تازه" },
            ].map((stat) => (
              <div key={stat.label} className="text-center group min-w-[80px]">
                <motion.div
                  className="text-3xl sm:text-4xl md:text-5xl font-black text-[#8B5E3C] mb-1.5 sm:mb-2"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.2 }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-xs sm:text-sm text-[#5D4037]/60">{stat.label}</div>
              </div>
            ))}
          </motion.div>

          <SectionDivider />
        </div>
      </section>

      {/* ───── Coffee of the Day ───── */}
      <CoffeeOfTheDaySection id="coffee-day" />

      {/* ───── Menu Section ───── */}
      <section
        id="menu"
        className="py-16 sm:py-24 md:py-32 bg-gradient-to-b from-[#FDF8F0] via-[#FBF4EA] to-[#F5EDE0] relative overflow-hidden"
      >
        <PersianPattern />

        <div className="max-w-7xl mx-auto px-3 sm:px-6 relative z-10">
          <motion.div
            className="text-center mb-10 sm:mb-14 md:mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <SectionDivider />
            <h2 className="text-[28px] sm:text-4xl md:text-5xl font-bold text-[#3E2723] mb-3 sm:mb-4 font-nastaliq">
              منوی کافه تُ
            </h2>
            <p className="text-[#5D4037]/60 text-sm sm:text-base md:text-lg max-w-lg mx-auto leading-relaxed">
              هر محصول با عشق و وسواس تهیه شده، تا بهترین تجربه را برای شما
              رقم بزند
            </p>
          </motion.div>

          {menuCategories.map((category) => (
            <MenuCategorySection key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* ───── Quote of the Day ───── */}
      <QuoteOfTheDaySection id="quote" />

      {/* ───── FAQ Section ───── */}
      <FAQSection id="faq" />

      {/* ───── CTA Banner ───── */}
      <section className="relative py-14 sm:py-16 md:py-20 bg-[#FDF8F0] overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <motion.div
            className="border-2 border-[#8B5E3C]/60 rounded-3xl py-10 sm:py-14 md:py-16 px-6 sm:px-8 md:px-12 shadow-lg shadow-[#8B5E3C]/5"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-4xl sm:text-5xl md:text-7xl text-[#8B5E3C] mb-3 sm:mb-4 font-nastaliq">کافه تُ</p>
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-[#3E2723] mb-3 sm:mb-4">
              منتظر شما هستیم
            </h3>
            <p className="text-[#5D4037]/70 text-sm sm:text-base md:text-lg max-w-md mx-auto mb-6 sm:mb-8 leading-relaxed">
              یک فنجان قهوه، یک لحظه آرامش. بیایید داستان خود را در کافه تُ بنویسیم.
            </p>
            <button
              onClick={() => scrollTo("footer")}
              className="inline-flex items-center gap-2 bg-[#8B5E3C] hover:bg-[#6D4930] text-white px-6 py-3 sm:px-8 sm:py-3.5 rounded-2xl text-base sm:text-lg font-medium transition-all duration-300 hover:shadow-xl cursor-pointer border border-[#A0724E]/30 min-h-[48px]"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
              رزرو میز
            </button>
          </motion.div>
        </div>
      </section>

      {/* ───── Footer ───── */}
      <footer
        id="footer"
        className="bg-[#2C1B14] text-[#FDF8F0] mt-auto relative"
      >
        {/* Decorative top border */}
        <div className="h-1 bg-gradient-to-l from-transparent via-[#8B5E3C]/60 to-transparent" />
        <div className="h-px bg-gradient-to-l from-transparent via-[#D4B896]/30 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 lg:gap-8 text-center">
            {/* Brand */}
            <div className="col-span-2 sm:col-span-2 lg:col-span-1">
              <div className="mb-2 sm:mb-4">
                <span className="text-2xl sm:text-3xl font-nastaliq text-[#D4B896]">کافه تُ</span>
              </div>
              <p className="text-[#E8D5C0] leading-relaxed text-[11px] sm:text-sm">
                فضایی برای آرامش و ارتباط صمیمی. هر لحظه در کافه تُ، تعریفی از مهمان‌نوازی ایرانی است.
              </p>
            </div>

            {/* Address */}
            <div>
              <h4 className="text-xs sm:text-base font-bold mb-2 sm:mb-4 text-[#D4B896]">
                آدرس
              </h4>
              <div className="flex items-start justify-center gap-2 sm:gap-3 text-[#E8D5C0]">
                <MapPin className="w-3.5 h-3.5 sm:w-5 sm:h-5 mt-0.5 shrink-0 text-[#8B5E3C]" />
                <p className="leading-relaxed text-[11px] sm:text-sm">
                  تهران، ولیعصر، میرزای شیرازی، پلاک ۲۴
                </p>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-xs sm:text-base font-bold mb-2 sm:mb-4 text-[#D4B896]">
                تماس با ما
              </h4>
              <div className="space-y-1.5 sm:space-y-3 flex flex-col items-center">
                <div className="flex items-center gap-2 sm:gap-3 text-[#E8D5C0] hover:text-white transition-colors cursor-pointer">
                  <Phone className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0 text-[#8B5E3C]" />
                  <span className="text-[11px] sm:text-sm" dir="ltr">۰۲۱-۸۸۷۷۶۶۵۵</span>
                </div>
                <div className="flex items-center gap-2 sm:gap-3 text-[#E8D5C0] hover:text-white transition-colors cursor-pointer">
                  <Instagram className="w-3.5 h-3.5 sm:w-5 sm:h-5 shrink-0 text-[#8B5E3C]" />
                  <span className="text-[11px] sm:text-sm" dir="ltr">@cafe.to</span>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="col-span-2 sm:col-span-1">
              <h4 className="text-xs sm:text-base font-bold mb-2 sm:mb-4 text-[#D4B896]">
                ساعات کاری
              </h4>
              <div className="flex items-start justify-center gap-2 sm:gap-3 text-[#E8D5C0] text-[11px] sm:text-sm">
                <Clock className="w-3.5 h-3.5 sm:w-5 sm:h-5 mt-0.5 shrink-0 text-[#8B5E3C]" />
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-0.5 sm:flex-col sm:items-center sm:gap-x-0 sm:gap-y-1">
                  <span>شنبه تا چهارشنبه <strong className="text-white">۸ تا ۲۳</strong></span>
                  <span>پنج‌شنبه و جمعه <strong className="text-white">۹ تا ۲۴</strong></span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-[#8B5E3C]/20 mt-6 sm:mt-10 pt-4 sm:pt-6 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-[11px] sm:text-sm text-[#E8D5C0]/80 text-center">
            <p>© ۱۴۰۴ کافه تُ — تمامی حقوق محفوظ است</p>
            <span className="hidden sm:inline text-[#8B5E3C]/40">|</span>
            <p>طراحی شده توسط <span className="text-[#D4B896]">علی نوزاد</span></p>
          </div>
        </div>
      </footer>

      {/* ───── Back to Top ───── */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={() => scrollTo("hero")}
            className="fixed bottom-5 left-5 sm:bottom-6 sm:left-6 z-40 bg-[#8B5E3C] hover:bg-[#6D4930] text-white w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-xl shadow-[#8B5E3C]/30 transition-all duration-300 cursor-pointer hover:shadow-2xl"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            aria-label="بازگشت به بالا"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ───── Menu Category Component ───── */

function MenuCategorySection({ category }: { category: MenuCategory }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <div ref={ref} className="mb-10 sm:mb-16 md:mb-24 last:mb-0">
      {/* Category Header */}
      <motion.div
        className="flex items-center gap-2 sm:gap-4 mb-5 sm:mb-8 md:mb-10"
        initial={{ opacity: 0, x: 40 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-1.5 sm:gap-3 bg-[#8B5E3C] text-white px-3 py-2 sm:px-6 sm:py-3 rounded-full shadow-lg shadow-[#8B5E3C]/20">
          {categoryIconMap[category.id]}
          <h3 className="text-sm sm:text-xl md:text-2xl font-bold">{category.title}</h3>
        </div>
        <div className="flex-1 h-px bg-gradient-to-l from-transparent via-[#8B5E3C]/25 to-[#8B5E3C]/25" />
      </motion.div>

      {/* Menu Grid - 2 columns on mobile */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 md:gap-7">
        {category.items.map((item, index) => (
          <MenuCard key={item.name} item={item} index={index} />
        ))}
      </div>
    </div>
  );
}

/* ───── Coffee of the Day Component ───── */

function CoffeeOfTheDaySection({ id }: { id: string }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % featuredDrinks.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const drink = featuredDrinks[current];

  return (
    <section id={id} className="relative py-14 sm:py-20 md:py-28 bg-[#3E2723] overflow-hidden">
      <PersianPattern />
      {/* Gold line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-l from-transparent via-[#D4B896]/30 to-transparent" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          className="text-center mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-[28px] sm:text-4xl md:text-5xl font-bold text-[#D4B896] font-nastaliq">
            قهوه روز
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row items-center gap-6 md:gap-12"
          >
            {/* Image */}
            <div className="relative w-48 h-48 sm:w-56 sm:h-56 md:w-72 md:h-72 shrink-0">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#8B5E3C]/30 to-transparent" />
              <div className="absolute inset-3 sm:inset-4 rounded-full border-2 border-[#D4B896]/20" />
              <img
                src={drink.image}
                alt={drink.name}
                className="w-full h-full object-cover rounded-full border-4 border-[#8B5E3C]/40 shadow-2xl shadow-black/30"
              />
              {/* Badge */}
              <div className="absolute -top-1 -right-1 sm:top-2 sm:right-2 bg-[#8B5E3C] text-white px-3 py-1 sm:px-4 sm:py-1.5 rounded-full text-[10px] sm:text-xs md:text-sm font-bold shadow-lg shadow-[#8B5E3C]/40 border border-[#D4B896]/20">
                {drink.badge}
              </div>
            </div>

            {/* Text */}
            <div className="text-center md:text-right flex-1">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#FDF8F0] mb-3 sm:mb-4">
                {drink.name}
              </h3>
              <p className="text-[#D4B896]/80 text-sm sm:text-base md:text-lg leading-relaxed mb-4 sm:mb-6 max-w-md mx-auto md:mx-0">
                {drink.desc}
              </p>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-2xl sm:text-3xl md:text-4xl font-black text-[#D4B896]">{drink.price}</span>
                <span className="text-[#D4B896]/50 text-sm md:text-base">تومان</span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10">
          {featuredDrinks.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 cursor-pointer min-h-[16px] min-w-[16px] flex items-center justify-center ${
                current === i
                  ? "w-8 h-3 bg-[#D4B896]"
                  : "w-3 h-3 bg-[#D4B896]/30 hover:bg-[#D4B896]/50"
              }`}
              aria-label={`پیشنهاد ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───── Quote of the Day Component ───── */

function QuoteOfTheDaySection({ id }: { id: string }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % quotes.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id={id} className="relative py-14 sm:py-20 md:py-24 bg-[#FDF8F0] overflow-hidden">
      <PersianPattern />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10 text-center">
        <motion.div
          className="mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionDivider />
          <h2 className="text-[28px] sm:text-4xl md:text-5xl font-bold text-[#3E2723] font-nastaliq">
            نقل قول روز
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Quote icon */}
            <div className="mb-4 sm:mb-6">
              <Quote className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-[#8B5E3C]/20 mx-auto" />
            </div>

            <blockquote className="text-lg sm:text-xl md:text-2xl text-[#3E2723] leading-relaxed sm:leading-loose font-medium mb-4 sm:mb-6">
              «{quotes[current].text}»
            </blockquote>

            <div className="flex items-center justify-center gap-2">
              <span className="h-px w-6 sm:w-8 bg-[#8B5E3C]/30" />
              <cite className="text-[#8B5E3C] text-sm sm:text-base not-italic font-medium">
                {quotes[current].author}
              </cite>
              <span className="h-px w-6 sm:w-8 bg-[#8B5E3C]/30" />
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
          {quotes.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`rounded-full transition-all duration-300 cursor-pointer min-h-[16px] min-w-[16px] flex items-center justify-center ${
                current === i
                  ? "w-8 h-3 bg-[#8B5E3C]"
                  : "w-3 h-3 bg-[#8B5E3C]/25 hover:bg-[#8B5E3C]/40"
              }`}
              aria-label={`نقل قول ${i + 1}`}
            />
          ))}
        </div>

        <SectionDivider />
      </div>
    </section>
  );
}

/* ───── FAQ Component ───── */

function FAQSection({ id }: { id: string }) {
  return (
    <section id={id} className="relative py-14 sm:py-20 md:py-28 bg-gradient-to-b from-[#FBF4EA] to-[#F5EDE0] overflow-hidden">
      <PersianPattern />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          className="text-center mb-8 sm:mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <SectionDivider />
          <h2 className="text-[28px] sm:text-4xl md:text-5xl font-bold text-[#3E2723] mb-3 sm:mb-4 font-nastaliq">
            سوالات متداول
          </h2>
          <p className="text-[#5D4037]/60 text-sm sm:text-base md:text-lg max-w-lg mx-auto leading-relaxed">
            پاسخ سوالات رایج درباره کافه تُ را اینجا بیابید
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Accordion type="single" collapsible className="space-y-2.5 sm:space-y-3">
            {faqItems.map((item, index) => (
              <AccordionItem
                key={index}
                value={`faq-${index}`}
                className="bg-white rounded-xl sm:rounded-2xl border border-[#D4B896]/15 shadow-sm hover:shadow-md hover:border-[#8B5E3C]/20 transition-all duration-300 px-4 sm:px-6 data-[state=open]:border-[#8B5E3C]/25 data-[state=open]:shadow-md overflow-hidden"
              >
                <AccordionTrigger className="text-sm sm:text-base md:text-lg font-bold text-[#3E2723] hover:text-[#8B5E3C] hover:no-underline py-4 sm:py-5 [&>svg]:text-[#8B5E3C] [&>svg]:transition-transform [&>svg]:duration-300 [&>svg]:shrink-0 min-h-[48px] justify-center text-center [&>svg]:absolute [&>svg]:left-4 relative pr-10 pl-10">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#5D4037]/75 text-xs sm:text-sm md:text-base leading-relaxed pb-4 sm:pb-5">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
