"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useInView,
} from "framer-motion";
import { ArrowRight, Building2, Landmark, UtensilsCrossed, ChevronDown, MapPin } from "lucide-react";
import { HOTELS } from "@/lib/hotelData";
import { useIntroDone } from "@/components/IntroSplash";

// ──────────────────────────────────────────────────────────────────
//  Data
// ──────────────────────────────────────────────────────────────────
const businesses = [
  {
    id: "hotels",
    label: "Hotels",
    icon: Building2,
    tagline: "Luxury Stays in Kerala's Heart",
    description:
      "Experience unparalleled hospitality at Kannamundayil Residency. Two iconic properties — Erattupetta & Poonjar — each offering warmth, comfort, and the spirit of Kerala.",
    accentColor: "#8B3A4A",
    bgGradient: "from-maroon-dark via-[#8B3A4A]/70 to-black/50",
    borderColor: "border-[#8B3A4A]",
    badgeStyle: "bg-[#8B3A4A] text-white",
    children: [
      {
        name: "Erattupetta",
        subtitle: "Kannamundayil Residency",
        link: "/erattupetta-hotel",
        img: HOTELS.erattupetta.heroImageMobile,
        imgPosition: HOTELS.erattupetta.heroPositionMobile,
        location: "Erattupetta, Kottayam",
      },
      {
        name: "Poonjar",
        subtitle: "Kannamundayil Residency",
        link: "/poonjar-hotel",
        img: HOTELS.poonjar.heroImageMobile,
        imgPosition: HOTELS.poonjar.heroPositionMobile,
        location: "Poonjar, Kottayam",
      },
    ],
  },
  {
    id: "finance",
    label: "Gold Loan",
    icon: Landmark,
    tagline: "Trusted Gold Loan & Financial Services",
    description:
      "Kannamundayil Gold Loan offers reliable gold loan services and financial solutions built on decades of trust across Kottayam district.",
    accentColor: "#b8860b",
    bgGradient: "from-[#3d2f00] via-[#b8860b]/60 to-black/60",
    borderColor: "border-amber-600",
    badgeStyle: "bg-amber-600 text-white",
    link: "/finance",
    img: "/landing-page/Finance/gold-loan-erattupetta-branch.webp",
    children: null,
  },
  {
    id: "bakery",
    label: "Bakery",
    icon: UtensilsCrossed,
    tagline: "Fresh Bakes, Every Day",
    description:
      "Kannamundayil Bakes offers a delightful range of shakes, fresh juices, faloodas, ice creams, and savoury snacks crafted with love — a local favourite.",
    accentColor: "#c05a2d",
    bgGradient: "from-[#3d1500] via-[#c05a2d]/60 to-black/60",
    borderColor: "border-orange-600",
    badgeStyle: "bg-orange-600 text-white",
    link: "/bakery",
    img: "/BAKERY/ABSM-101.webp",
    children: null,
  },
];

// ──────────────────────────────────────────────────────────────────
//  Sub-components
// ──────────────────────────────────────────────────────────────────

/** Animated counter */
function Counter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1800;
    const step = (timestamp: number, startTime: number) => {
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame((ts) => step(ts, startTime));
    };
    requestAnimationFrame((ts) => step(ts, ts));
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

/** Single hotel card inside Hotels section */
function HotelCard({ child, i }: { child: NonNullable<(typeof businesses)[0]["children"]>[0]; i: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: i * 0.15 }}
      className="group relative overflow-hidden rounded-2xl cursor-pointer"
    >
      <Link href={child.link} className="block h-full">
        {/* Image */}
        <div className="relative h-[460px] md:h-[580px] overflow-hidden">
          <Image
            src={child.img}
            alt={child.name}
            fill
            className="object-cover transition-transform duration-[1200ms] group-hover:scale-110"
            style={{ objectPosition: child.imgPosition }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />

          {/* Dark overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 group-hover:from-black/90 transition-all duration-700" />

          {/* Corner flourish */}
          <div className="absolute top-5 right-5 w-12 h-12 border-t-2 border-r-2 border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />
          <div className="absolute bottom-5 left-5 w-12 h-12 border-b-2 border-l-2 border-white/20 opacity-0 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110" />

          {/* Location badge */}
          <div className="absolute top-5 left-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
              className="flex items-center gap-2 bg-black/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10"
            >
              <MapPin size={12} className="text-[#8B3A4A]" />
              <span className="text-white/80 text-[12px] tracking-[0.2em] uppercase">{child.location}</span>
            </motion.div>
          </div>

          {/* Content */}
          <div className="absolute inset-x-0 bottom-0 p-8 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
            <p className="inline-block bg-[#8B3A4A] text-white text-[13px] tracking-[0.25em] uppercase font-bold mb-4 px-3 py-1 rounded-sm shadow-xl border border-white/10">
              {child.subtitle}
            </p>
            <h3 className="text-white text-4xl md:text-5xl font-serif mb-3 drop-shadow-lg">
              {child.name}
            </h3>
            <div className="h-[2px] w-0 bg-[#8B3A4A] group-hover:w-16 transition-all duration-700 mb-4" />
            <motion.div
              className="flex items-center gap-2 text-white/0 group-hover:text-white/80 transition-all duration-500 text-sm tracking-widest uppercase"
            >
              <span>Enter</span>
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/** Business section card (Finance / Bakery) */
function BusinessCard({
  biz,
  index,
}: {
  biz: (typeof businesses)[1];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = biz.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 80 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: index * 0.2 }}
      className="group relative overflow-hidden rounded-2xl cursor-pointer"
    >
      <Link href={biz.link!} className="block h-full">
        <div className="relative h-[420px] md:h-[540px] overflow-hidden">
          <Image
            src={biz.img!}
            alt={biz.label}
            fill
            className="object-cover transition-transform duration-[1200ms] group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${biz.bgGradient} opacity-90 group-hover:opacity-95 transition-all duration-700`} />

          {/* Decorative grid lines */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-700"
            style={{
              backgroundImage: `linear-gradient(${biz.accentColor} 1px, transparent 1px), linear-gradient(90deg, ${biz.accentColor} 1px, transparent 1px)`,
              backgroundSize: "40px 40px"
            }}
          />

          <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-between">
            {/* Top */}
            <div className="flex items-center justify-between">
              <span
                className={`text-[12px] tracking-[0.3em] uppercase font-bold px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-sm ${biz.badgeStyle}`}
              >
                {biz.label}
              </span>
              <div
                className="w-12 h-12 rounded-full border border-white/20 backdrop-blur-sm flex items-center justify-center group-hover:border-white/60 transition-colors duration-500"
                style={{ backgroundColor: `${biz.accentColor}30` }}
              >
                <Icon size={20} className="text-white" />
              </div>
            </div>

            {/* Bottom */}
            <div className="translate-y-3 group-hover:translate-y-0 transition-transform duration-500">
              <p className="text-white/60 text-xs tracking-[0.25em] uppercase mb-3">{biz.tagline}</p>
              <h3 className="text-white text-4xl md:text-5xl font-serif mb-4 drop-shadow-lg">
                Kannamundayil<br />
                <em className="not-italic" style={{ color: biz.accentColor === "#b8860b" ? "#f5d47a" : biz.accentColor === "#c05a2d" ? "#ffb085" : biz.accentColor }}>
                  {biz.label}
                </em>
              </h3>
              <div
                className="h-[2px] w-0 group-hover:w-16 transition-all duration-700 mb-5"
                style={{ backgroundColor: biz.accentColor }}
              />
              <p className="text-white/70 font-light text-sm leading-relaxed max-w-sm opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                {biz.description}
              </p>
              <div className="flex items-center gap-2 text-white/80 mt-6 text-sm tracking-widest uppercase">
                <span>Explore</span>
                <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-500" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// ──────────────────────────────────────────────────────────────────
//  Main Page
// ──────────────────────────────────────────────────────────────────
export default function GroupLandingPage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  // Hero text waits until the intro screen lifts
  const introDone = useIntroDone();

  const [activeHero, setActiveHero] = useState(0);
  const [showHotelOptions, setShowHotelOptions] = useState(false);

  /** Hero slideshow: building + 4 rooms per hotel, then the ventures (the Explore button opens each one) */
  const erattupetta = {
    label: "Featured Property",
    title: "Kannamundayil Residency, Erattupetta",
    desc: "A family-run tourist home in the heart of Erattupetta, blending modern comfort with the warmth and hospitality of Kerala.",
    href: HOTELS.erattupetta.basePath,
    cta: "Explore Property",
  };
  const poonjar = {
    label: "Featured Property",
    title: "Kannamundayil Residency, Poonjar",
    desc: "Bright, spacious rooms looking out over Poonjar's green hills, where calm surroundings meet true Kerala hospitality.",
    href: HOTELS.poonjar.basePath,
    cta: "Explore Property",
  };
  const heroBgs = [
    { ...erattupetta, src: HOTELS.erattupetta.heroImage, srcMobile: HOTELS.erattupetta.heroImageMobile, position: HOTELS.erattupetta.heroPosition, positionMobile: HOTELS.erattupetta.heroPositionMobile },
    { ...erattupetta, src: "/Erattupetta/erattupetta-executive-room/ABSM-15.webp", srcMobile: "/Erattupetta/erattupetta-executive-room/ABSM-15.webp", position: "center 60%", positionMobile: "45% center" },
    { ...erattupetta, src: "/Erattupetta/erattupetta-deluxe-room/ROOM2/ABSM-10.webp", srcMobile: "/Erattupetta/erattupetta-deluxe-room/ROOM2/ABSM-10.webp", position: "center 60%", positionMobile: "70% center" },
    { ...erattupetta, src: "/Erattupetta/erattupetta-deluxe-room/ROOM4/ABSM-23.webp", srcMobile: "/Erattupetta/erattupetta-deluxe-room/ROOM4/ABSM-23.webp", position: "center 60%", positionMobile: "50% center" },
    { ...erattupetta, src: "/Erattupetta/erattupetta-deluxe-room/ROOM5/ABSM-27.webp", srcMobile: "/Erattupetta/erattupetta-deluxe-room/ROOM5/ABSM-27.webp", position: "center 60%", positionMobile: "45% center" },
    { ...poonjar, src: HOTELS.poonjar.heroImage, srcMobile: HOTELS.poonjar.heroImageMobile, position: HOTELS.poonjar.heroPosition, positionMobile: HOTELS.poonjar.heroPositionMobile },
    { ...poonjar, src: "/Poonjar/poonjar-deluxe-room/ROOM1/ABSM-87.webp", srcMobile: "/Poonjar/poonjar-deluxe-room/ROOM1/ABSM-87.webp", position: "center 60%", positionMobile: "60% center" },
    { ...poonjar, src: "/Poonjar/poonjar-standard-room/ROOM2/ABSM-79.webp", srcMobile: "/Poonjar/poonjar-standard-room/ROOM2/ABSM-79.webp", position: "center 55%", positionMobile: "35% center" },
    { ...poonjar, src: "/Poonjar/poonjar-non-ac-double-room/ROOM3/ABSM-55.webp", srcMobile: "/Poonjar/poonjar-non-ac-double-room/ROOM3/ABSM-55.webp", position: "center 60%", positionMobile: "45% center" },
    { ...poonjar, src: "/Poonjar/poonjar-non-ac-double-room/ROOM4/ABSM-60.webp", srcMobile: "/Poonjar/poonjar-non-ac-double-room/ROOM4/ABSM-60.webp", position: "center 60%", positionMobile: "70% center" },
    { label: "Our Ventures", title: "Kannamundayil Gold Loan", desc: businesses[1].description, href: "/finance", cta: "Explore", src: "/landing-page/Finance/gold-loan-office-reception.webp", srcMobile: "/landing-page/Finance/gold-loan-office-reception.webp", position: "center", positionMobile: "92% center" },
    { label: "Our Ventures", title: "Kannamundayil Bakes", desc: businesses[2].description, href: "/bakery", cta: "Explore", src: "/BAKERY/ABSM-102.webp", srcMobile: "/BAKERY/ABSM-102.webp", position: "center", positionMobile: "60% center" },
  ];
  const slide = heroBgs[activeHero];

  // Auto-advance; restarts whenever the slide changes, so a manual skip gets the full 5s.
  // It waits for the intro screen to lift, so visitors always start on the first photo.
  useEffect(() => {
    if (!introDone) return;
    const t = setTimeout(() => setActiveHero((p) => (p + 1) % heroBgs.length), 5000);
    return () => clearTimeout(t);
  }, [activeHero, heroBgs.length, introDone]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = () => setShowHotelOptions(false);
    window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, []);

  /** Tap the left / right side of the hero to skip — shows a YouTube-style flash */
  const [skipFlash, setSkipFlash] = useState<{ side: "left" | "right"; id: number } | null>(null);
  const skip = (side: "left" | "right") => {
    setActiveHero((p) => (p + (side === "right" ? 1 : -1) + heroBgs.length) % heroBgs.length);
    setSkipFlash({ side, id: Date.now() });
  };
  useEffect(() => {
    if (!skipFlash) return;
    const t = setTimeout(() => setSkipFlash(null), 750);
    return () => clearTimeout(t);
  }, [skipFlash]);

  return (
    <div className="flex flex-col min-h-screen bg-cream text-ink overflow-x-hidden">
      {/* ══════════════════════════════
          HERO
      ══════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative h-svh min-h-[640px] flex flex-col overflow-hidden bg-[#2a2124]"
      >
        {/* Animated background slideshow — the first photo is shown instantly; later slides cross-fade */}
        <AnimatePresence mode="sync" initial={false}>
          <motion.div
            key={activeHero}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 z-0"
          >
            <motion.div style={{ y: heroY }} className="absolute inset-0">
              <div className="hidden md:block absolute inset-0">
                <Image
                  src={heroBgs[activeHero].src}
                  alt="Kannamundayil Group"
                  fill
                  className="object-cover"
                  style={{ objectPosition: heroBgs[activeHero].position }}
                  sizes="100vw"
                  priority
                />
              </div>
              <div className="block md:hidden absolute inset-0">
                <Image
                  src={heroBgs[activeHero].srcMobile}
                  alt="Kannamundayil Group"
                  fill
                  className="object-cover"
                  style={{ objectPosition: heroBgs[activeHero].positionMobile }}
                  sizes="100vw"
                  priority
                />
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>

        {/* Shade — same as the hotel page heroes */}
        <div className="absolute inset-0 z-[1] bg-gradient-to-t from-black/85 via-black/25 to-black/40" />
        <div className="absolute inset-0 z-[1] hidden md:block bg-gradient-to-r from-black/60 via-black/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 z-[1] h-3/4 md:hidden bg-gradient-to-t from-black/80 via-black/50 to-transparent" />

        {/* Animated grain texture */}
        <div
          className="absolute inset-0 z-[2] opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            backgroundSize: "200px 200px",
          }}
        />

        {/* Invisible left / right tap zones (under the text, which lets clicks pass through) */}
        {(["left", "right"] as const).map((side) => (
          <button
            key={side}
            type="button"
            aria-label={side === "left" ? "Previous slide" : "Next slide"}
            onClick={() => skip(side)}
            className={`absolute top-0 bottom-0 z-[5] w-1/4 md:w-1/5 cursor-pointer focus:outline-none ${side === "left" ? "left-0" : "right-0"}`}
          />
        ))}

        {/* YouTube-style skip flash */}
        <AnimatePresence>
          {skipFlash && (
            <motion.div
              key={skipFlash.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={`absolute top-0 bottom-0 z-[6] w-[38%] md:w-[30%] pointer-events-none flex items-center justify-center bg-white/15 ${skipFlash.side === "left" ? "left-0 rounded-r-[50%]" : "right-0 rounded-l-[50%]"}`}
            >
              <div className={`flex items-center gap-0.5 ${skipFlash.side === "left" ? "flex-row-reverse" : ""}`}>
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0.2 }}
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 0.45, delay: i * 0.12 }}
                    className={`block w-0 h-0 border-y-[9px] border-y-transparent ${skipFlash.side === "left" ? "border-r-[14px] border-r-white" : "border-l-[14px] border-l-white"}`}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 max-w-6xl mx-auto pt-24 pointer-events-none"
        >
          {/* Pre-title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={introDone ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="flex items-center gap-2 md:gap-3 mb-4 md:mb-6"
          >
            <div className="h-px w-8 md:w-12 bg-white/70" />
            <span className="text-white text-[13px] md:text-[13px] tracking-[0.3em] md:tracking-[0.5em] uppercase font-bold text-nowrap [text-shadow:0_2px_14px_rgba(0,0,0,0.6)]">
              Welcome to the
            </span>
            <div className="h-px w-8 md:w-12 bg-white/70" />
          </motion.div>

          {/* Main heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={introDone ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.5, duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-3xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-montserrat font-extrabold uppercase text-white leading-tight md:leading-[0.95] mb-4 md:mb-6 tracking-[0.06em] md:tracking-[0.1em] pl-[0.06em] md:pl-[0.1em] [text-shadow:0_4px_24px_rgba(0,0,0,0.55)]"
          >
            Kannamundayil
          </motion.h1>

          <motion.div
            initial={{ width: 0 }}
            animate={introDone ? { width: "3rem" } : undefined}
            transition={{ delay: 1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-[2px] md:h-[3px] bg-[#8B3A4A] mb-4 md:mb-6"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={introDone ? { opacity: 1, y: 0 } : undefined}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="text-white [text-shadow:0_2px_14px_rgba(0,0,0,0.6)] text-xs md:text-lg tracking-[0.3em] md:tracking-[0.8em] uppercase font-medium max-w-2xl leading-relaxed"
          >
            Group of Companies
          </motion.p>

        </motion.div>

        {/* Featured strip — changes with each slide */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={introDone ? { opacity: 1, y: 0 } : undefined}
          transition={{ delay: 1.6, duration: 0.8 }}
          style={{ opacity: heroOpacity }}
          className="relative z-10 w-full pointer-events-none"
        >
          <div className="container mx-auto max-w-7xl px-6 md:px-12 pb-11 md:pb-14">
            <AnimatePresence mode="wait">
              <motion.div
                key={slide.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="grid md:grid-cols-[auto_1fr] gap-3 md:gap-8 items-start text-left"
              >
                {/* Label + line */}
                <div className="flex items-center gap-4 md:pt-1">
                  <span className="text-white text-sm md:text-base font-semibold whitespace-nowrap [text-shadow:0_2px_10px_rgba(0,0,0,0.6)]">
                    {slide.label}
                  </span>
                  <span className="h-px w-10 md:w-20 bg-white/70" />
                </div>

                {/* Title, description, button */}
                <div>
                  <p className="text-white text-xl md:text-2xl font-semibold leading-snug [text-shadow:0_2px_12px_rgba(0,0,0,0.6)]">
                    {slide.title}
                  </p>
                  <p className="mt-2 md:mt-3 text-white/90 text-sm md:text-base leading-relaxed max-w-3xl line-clamp-2 md:line-clamp-none [text-shadow:0_2px_10px_rgba(0,0,0,0.6)]">
                    {slide.desc}
                  </p>
                  <div className="mt-4 md:mt-5 flex md:justify-end">
                    <Link
                      href={slide.href}
                      className="pointer-events-auto group inline-flex items-center gap-2 border border-white/70 px-5 py-2.5 text-white text-xs md:text-sm font-bold uppercase tracking-[0.2em] backdrop-blur-sm bg-white/5 hover:bg-white hover:text-maroon transition-colors duration-300"
                    >
                      {slide.cta}
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
        {/* Slideshow dots — bottom centre */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={introDone ? { opacity: 1 } : undefined}
          transition={{ delay: 1.4 }}
          className="absolute bottom-3 md:bottom-5 left-1/2 -translate-x-1/2 z-20 flex gap-2"
        >
          {heroBgs.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveHero(i)}
              aria-label={`Show slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-500 ${activeHero === i ? "w-8 bg-white shadow" : "w-1.5 bg-white/70 shadow"
                }`}
            />
          ))}
        </motion.div>
      </section>

      {/* ══════════════════════════════
          STATS STRIP
      ══════════════════════════════ */}
      <section className="bg-maroon py-16 border-y border-maroon-dark/20">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: 20, suffix: "+", label: "Years of Legacy" },
              { value: 2, suffix: "", label: "Hotel Properties" },
              { value: 10000, suffix: "+", label: "Happy Guests" },
              { value: 3, suffix: "", label: "Business Verticals" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <p className="text-4xl md:text-5xl font-serif font-semibold text-white mb-2">
                  <Counter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-white/80 text-xs font-bold tracking-[0.2em] uppercase">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          HOTELS SECTION
      ══════════════════════════════ */}
      <section className="py-24 md:py-36 bg-cream">
        <div className="container mx-auto px-6 max-w-7xl">
          {/* Section header */}
          <div className="mb-14 md:mb-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-4 mb-5"
            >
              <div className="w-10 h-10 rounded-xl bg-[#8B3A4A]/20 border border-[#8B3A4A]/30 flex items-center justify-center">
                <Building2 size={18} className="text-[#8B3A4A]" />
              </div>
              <span className="text-maroon text-xs font-bold tracking-[0.35em] uppercase">Our Properties</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-6xl font-serif text-ink leading-tight mb-4"
            >
              Kannamundayil Hotels
            </motion.h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "4rem" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-[2px] bg-[#8B3A4A] mb-6"
            />
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-ink/75 text-lg font-light max-w-xl"
            >
              Choose your destination — two exceptional properties across Kerala's most scenic regions.
            </motion.p>
          </div>

          {/* Two hotel cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {businesses[0].children!.map((child, i) => (
              <HotelCard key={child.name} child={child} i={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          FINANCE + BAKERY SECTION
      ══════════════════════════════ */}
      <section className="py-24 md:py-36 bg-cream-dark">
        <div className="container mx-auto px-6 max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-14 md:mb-20"
          >
            <p className="text-maroon text-xs font-bold tracking-[0.35em] uppercase mb-4">More From Us</p>
            <h2 className="text-4xl md:text-6xl font-serif text-ink leading-tight mb-4">
              Our Other Ventures
            </h2>
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "4rem" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-[2px] bg-amber-600 mb-6"
            />
            <p className="text-ink/75 font-light max-w-xl text-lg">
              Beyond hospitality — financial services and artisan baking that serve our community.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {businesses.slice(1).map((biz, i) => (
              <BusinessCard key={biz.id} biz={biz as any} index={i} />
            ))}
          </div>
        </div>
      </section>



      {/* ══════════════════════════════
          CTA FOOTER STRIP
      ══════════════════════════════ */}
      <section className="bg-maroon py-24">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-white/80 text-xs font-bold tracking-[0.35em] uppercase mb-4">Plan Your Visit</p>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
              Ready to Experience Kannamundayil?
            </h2>
            <div className="h-[2px] w-16 bg-white/50 mx-auto mb-8" />
            <p className="text-white/90 text-lg font-light mb-12 max-w-xl mx-auto">
              Whether you're looking for a luxurious stay, financial services, or fresh bakes — we're here for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="relative w-full sm:w-auto" onClick={(e) => e.stopPropagation()}>
                <button
                  onClick={() => setShowHotelOptions(!showHotelOptions)}
                  className="w-full inline-flex items-center justify-center gap-3 bg-white text-maroon-dark px-10 py-5 text-sm tracking-widest uppercase font-bold hover:bg-cream transition-all duration-300 shadow-2xl relative z-10"
                >
                  <Building2 size={18} />
                  View Hotels
                  <ChevronDown size={18} className={`transition-transform duration-500 ease-out ${showHotelOptions ? 'rotate-180 text-primary' : 'text-maroon-dark/40'}`} />
                </button>

                <AnimatePresence>
                  {showHotelOptions && (
                    <motion.div
                      initial={{ opacity: 0, y: 15, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 15, scale: 0.95 }}
                      transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                      className="absolute bottom-[calc(100%+12px)] left-0 right-0 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.3)] rounded-sm overflow-hidden z-20 flex flex-col min-w-[240px] border border-white/10"
                    >
                      <div className="p-3 bg-cream-dark/50 border-b border-cream-deep">
                        <p className="text-[12px] tracking-[0.2em] font-bold text-gray-400 uppercase text-center">Select Destination</p>
                      </div>
                      <Link
                        href="/erattupetta-hotel"
                        className="px-8 py-5 text-xs tracking-[0.25em] uppercase font-bold text-maroon-dark hover:bg-maroon hover:text-white transition-all duration-300 flex items-center justify-between group"
                      >
                        Erattupetta
                        <ArrowRight size={14} className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      </Link>
                      <Link
                        href="/poonjar-hotel"
                        className="px-8 py-5 text-xs tracking-[0.25em] uppercase font-bold text-maroon-dark hover:bg-maroon hover:text-white transition-all duration-300 flex items-center justify-between group"
                      >
                        Poonjar
                        <ArrowRight size={14} className="opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                      </Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/60 text-white px-10 py-5 text-sm tracking-widest uppercase font-medium hover:bg-white/10 transition-colors duration-300"
              >
                Contact Us
                <ArrowRight size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
