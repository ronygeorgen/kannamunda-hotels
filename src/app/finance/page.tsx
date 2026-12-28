"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import {
    Landmark, ShieldCheck, TrendingUp, Clock, Users, ArrowRight, Phone, Mail, MapPin, MessageCircle, X, ChevronLeft, ChevronRight
} from "lucide-react";

const services = [
    {
        icon: Landmark,
        title: "Gold Loans",
        desc: "Quick, hassle-free gold loans at competitive interest rates. Get instant liquidity against your gold assets with minimal documentation.",
    },
    {
        icon: ShieldCheck,
        title: "Secure & Trusted",
        desc: "Your gold is stored in bank-grade vaulted security with full insurance coverage — your peace of mind is our priority.",
    },
    {
        icon: TrendingUp,
        title: "Competitive Rates",
        desc: "We offer among the best per-gram rates in the district with no hidden charges, ensuring you get maximum value for your gold assets.",
    },
    {
        icon: Clock,
        title: "Instant Process",
        desc: "Loan disbursed within minutes. No lengthy paperwork, no wait times — walk in, get assessed, walk out with funds.",
    },
    {
        icon: Users,
        title: "Customer Relationship",
        desc: "Experienced staff with a fully computerised branch.",
    },
];

const stats = [
    { value: "20+", label: "Years of Trust" },
    { value: "10K+", label: "Happy Customers" },
    { value: "24/7", label: "Customer Support" },
];

const locations = [
    {
        name: "Head Office",
        address: "Kannamundayil Arcade, Erattupetta, Kottayam",
        phone: "9496161764",
        email: "kannamundayilfinance@gmail.com",
        open: "9 AM - 5:30 PM"
    },
    {
        name: "Branch 1",
        address: "Kannamundayil finance, Near KSRTC, Aruvithura P.O",
        phone: "9447639450",
        email: "kannamundayilfinance@gmail.com",
        open: "9 AM - 5:30 PM"
    },
    {
        name: "Branch 2",
        address: "Kannamundayil Finance, PB Road, Erattupetta",
        phone: "9495397664",
        email: "kannamundayilfinance@gmail.com",
        open: "9 AM - 5:30 PM"
    }
];

export default function FinancePage() {
    const heroRef = useRef(null);
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    const galleryItems = [
        { title: "Erattupetta Branch", tag: "Branch", src: "/landing-page/Finance/gold-loan-erattupetta-branch.webp" },
        { title: "Customer Counter", tag: "Interior", src: "/landing-page/Finance/gold-loan-counter.webp" },
        { title: "Branch Interior", tag: "Interior", src: "/landing-page/Finance/gold-loan-branch-interior.webp" },
        { title: "Grand Inauguration", tag: "Milestone", src: "/landing-page/Finance/gold-loan-inauguration-ribbon.webp" },
        { title: "Opening Day", tag: "Milestone", src: "/landing-page/Finance/gold-loan-opening-day.webp" },
        { title: "Inauguration Ceremony", tag: "Legacy", src: "/landing-page/Finance/gold-loan-inauguration-ceremony.webp" },
    ];

    const showPrev = () =>
        setSelectedIndex((i) => (i === null ? i : (i - 1 + galleryItems.length) % galleryItems.length));
    const showNext = () =>
        setSelectedIndex((i) => (i === null ? i : (i + 1) % galleryItems.length));

    useEffect(() => {
        if (selectedIndex === null) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "ArrowLeft") showPrev();
            else if (e.key === "ArrowRight") showNext();
            else if (e.key === "Escape") setSelectedIndex(null);
        };
        window.addEventListener("keydown", onKey);
        return () => window.removeEventListener("keydown", onKey);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedIndex]);

    return (
        <div className="min-h-screen bg-cream text-ink overflow-x-hidden">
            {/* ── HERO ── */}
            <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
                <motion.div style={{ y }} className="absolute inset-0 z-0">
                    <Image
                        src="/landing-page/Finance/gold-loan-office-swarnapanayam.webp"
                        alt="Kannamundayil Gold Loan office"
                        fill
                        className="object-cover object-center"
                        priority
                    />
                </motion.div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-amber-950/70 via-black/60 to-black/60 z-[1]" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent z-[1]" />

                <motion.div style={{ opacity }} className="relative z-10 w-full px-4 sm:px-6 max-w-5xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="flex items-center justify-center gap-2 mb-6"
                    >
                        <div className="h-px w-8 bg-amber-400/40" />
                        <span className="text-amber-400/70 text-[13px] tracking-[0.25em] uppercase">Kannamundayil Group</span>
                        <div className="h-px w-8 bg-amber-400/40" />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-amber-600/20 border border-amber-500/30 backdrop-blur-sm mb-8"
                    >
                        <Landmark size={36} className="text-amber-400" />
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.55, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                        className="text-4xl sm:text-5xl md:text-7xl lg:text-[5.5rem] font-montserrat font-black uppercase text-white mb-4 drop-shadow-2xl leading-[0.9] tracking-tighter"
                    >
                        Kannamundayil
                        <br />
                        <span className="text-amber-400">Gold Loan</span>
                    </motion.h1>

                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: "5rem" }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="h-[3px] bg-amber-600 mx-auto mb-6"
                    />

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="text-white/70 text-lg md:text-xl font-light max-w-2xl mx-auto mb-10"
                    >
                        Trusted gold loan services across Erattupetta, Kottayam District — 20+ years of financial excellence.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1, duration: 0.8 }}
                        className="flex flex-col gap-3 sm:flex-row sm:gap-4 justify-center px-4 sm:px-0"
                    >
                        <a
                            href="tel:+919496161764"
                            className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 text-sm tracking-widest uppercase font-bold transition-colors duration-300 shadow-2xl"
                        >
                            <Phone size={16} />
                            Call Now
                        </a>
                        <Link
                            href="/"
                            className="inline-flex items-center justify-center gap-2 border border-white/20 text-white/80 px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-white/10 transition-colors duration-300"
                        >
                            Back to Home
                        </Link>
                    </motion.div>
                </motion.div>
            </section>

            {/* ── STATS ── */}
            <section className="bg-amber-50 border-y border-amber-100 py-16">
                <div className="container mx-auto px-6 max-w-5xl">
                    <div className="grid grid-cols-3 gap-4 md:gap-8 text-center">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                            >
                                <p className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold text-amber-700 mb-2">{stat.value}</p>
                                <p className="text-ink/70 font-bold text-[11px] sm:text-xs tracking-[0.15em] sm:tracking-[0.2em] uppercase">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── SERVICES ── */}
            <section className="py-24 md:py-36 bg-cream">
                <div className="container mx-auto px-6 max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16 md:mb-24"
                    >
                        <p className="text-amber-700 font-bold text-xs tracking-[0.35em] uppercase mb-4">What We Offer</p>
                        <h2 className="text-4xl md:text-5xl font-serif text-ink mb-4">Our Services</h2>
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: "4rem" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="h-[2px] bg-amber-600 mx-auto"
                        />
                    </motion.div>

                    <div className="flex flex-wrap justify-center gap-6">
                        {services.map((svc, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                className="w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] bg-white border border-cream-deep rounded-xl shadow-sm border-t-4 border-t-amber-600/50 hover:border-t-amber-600 p-10 group hover:shadow-xl hover:-translate-y-2 transition-all duration-500 flex flex-col items-center text-center"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center mb-6 group-hover:bg-amber-600/20 transition-colors duration-500">
                                    <svc.icon size={28} className="text-amber-600" />
                                </div>
                                <h3 className="text-xl font-serif text-ink mb-3">{svc.title}</h3>
                                <p className="text-ink/75 text-sm leading-relaxed font-light transition-colors duration-500">
                                    {svc.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── ABOUT / VISUAL ── */}
            <section className="py-24 md:py-36 bg-cream-dark">
                <div className="container mx-auto px-6 max-w-7xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                            className="relative h-[400px] md:h-[560px] rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <div className="absolute inset-0 border border-amber-600/20 z-0 translate-x-4 translate-y-4 rounded-2xl" />
                            <Image
                                src="/landing-page/Finance/gold-loan-head-office.webp"
                                alt="Kannamundayil Gold Loan head office"
                                fill
                                className="object-cover rounded-2xl"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-amber-950/50 to-transparent rounded-2xl" />
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
                        >
                            <p className="text-amber-700 font-bold text-xs tracking-[0.3em] uppercase mb-4">About Us</p>
                            <h2 className="text-4xl md:text-5xl font-serif text-ink leading-tight mb-6">
                                A Legacy of Financial<br />
                                <em className="not-italic text-amber-600">Trust & Transparency</em>
                            </h2>
                            <div className="h-[2px] w-16 bg-amber-600 mb-8" />
                            <p className="text-ink/80 text-lg leading-relaxed font-light mb-6">
                                Kannamundayil Gold Loan has been a cornerstone of financial services in Erattupetta, Kottayam district, for over two decades. With fully computerized branches and a commitment to transparency, we have grown into one of the most trusted gold loan providers in the region.
                            </p>
                            <p className="text-ink/75 text-lg leading-relaxed font-light mb-10">
                                our experienced professionals and modern systems ensure you get the best value for your gold with minimal formalities and maximum speed.
                            </p>

                            <div className="space-y-4">
                                {[
                                    { icon: MapPin, text: "Kannamundayil Arcade, Erattupetta, Kottayam" },
                                    { icon: Phone, text: "+91 94961 61764" },
                                    { icon: Mail, text: "kannamundayilfinance@gmail.com" },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-4 text-ink/80">
                                        <div className="w-10 h-10 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
                                            <item.icon size={16} className="text-amber-600" />
                                        </div>
                                        <span className="font-light">{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── LOCATIONS ── */}
            <section className="py-24 md:py-36 bg-cream">
                <div className="container mx-auto px-6 max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16 md:mb-24"
                    >
                        <p className="text-amber-700 font-bold text-xs tracking-[0.35em] uppercase mb-4">Our Network</p>
                        <h2 className="text-4xl md:text-5xl font-serif text-ink mb-4">Branch Locations</h2>
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: "4rem" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="h-[2px] bg-amber-600 mx-auto"
                        />
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {locations.map((loc, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="bg-white border border-cream-deep p-10 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col h-full"
                            >
                                <h3 className="text-2xl font-serif text-ink mb-6 flex items-center gap-3">
                                    <span className="w-2 h-8 bg-amber-600 rounded-full" />
                                    {loc.name}
                                </h3>
                                <div className="space-y-6 flex-grow">
                                    <div className="flex gap-4">
                                        <MapPin size={20} className="text-amber-600 shrink-0 mt-1" />
                                        <p className="text-ink/80 font-light leading-relaxed">{loc.address}</p>
                                    </div>
                                    <div className="flex gap-4">
                                        <Phone size={20} className="text-amber-600 shrink-0" />
                                        <a href={`tel:${loc.phone}`} className="text-ink hover:text-amber-700 transition-colors">{loc.phone}</a>
                                    </div>
                                    <div className="flex gap-4">
                                        <Mail size={20} className="text-amber-600 shrink-0" />
                                        <a href={`mailto:${loc.email}`} className="text-ink hover:text-amber-700 transition-colors break-all text-sm">{loc.email}</a>
                                    </div>
                                    {loc.open && (
                                        <div className="flex gap-4">
                                            <Clock size={20} className="text-amber-600 shrink-0" />
                                            <p className="text-ink/75 text-sm">Open: {loc.open}</p>
                                        </div>
                                    )}
                                </div>
                                <div className="mt-10 pt-6 border-t border-cream-deep flex items-center justify-between">
                                    <a
                                        href={`tel:${loc.phone}`}
                                        className="inline-flex items-center gap-2 text-amber-600 text-xs tracking-widest uppercase font-bold group"
                                    >
                                        Call Now
                                        <Phone size={14} className="group-hover:scale-110 transition-transform" />
                                    </a>
                                    <a
                                        href="https://wa.me/919496161764"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 text-green-500 text-xs tracking-widest uppercase font-bold group hover:text-green-400 transition-colors"
                                    >
                                        WhatsApp
                                        <MessageCircle size={15} className="group-hover:scale-110 transition-transform" />
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── GALLERY ── */}
            <section className="py-24 md:py-36 bg-cream-dark">
                <div className="container mx-auto px-6 max-w-7xl">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-16 md:mb-24"
                    >
                        <p className="text-amber-700 font-bold text-xs tracking-[0.35em] uppercase mb-4">Precision & Trust</p>
                        <h2 className="text-4xl md:text-5xl font-serif text-ink mb-4">Finance Gallery</h2>
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: "4rem" }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="h-[2px] bg-amber-600 mx-auto"
                        />
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {galleryItems.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                onClick={() => setSelectedIndex(i)}
                                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-cream-deep border border-cream-deep cursor-zoom-in"
                            >
                                <Image
                                    src={item.src}
                                    alt={item.title}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-95 group-hover:opacity-100"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                                <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <span className="text-amber-400 text-[12px] tracking-[0.2em] uppercase font-bold mb-2">{item.tag}</span>
                                    <h3 className="text-xl font-serif text-white">{item.title}</h3>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="bg-amber-50 border-t border-amber-100 py-24">
                <div className="container mx-auto px-6 max-w-3xl text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <p className="text-amber-700 font-bold text-xs tracking-[0.35em] uppercase mb-4">Get Started Today</p>
                        <h2 className="text-4xl md:text-5xl font-serif text-ink mb-6">
                            Need a Quick Loan?
                        </h2>
                        <div className="h-[2px] w-16 bg-amber-600 mx-auto mb-8" />
                        <p className="text-ink/75 font-light text-lg mb-10">
                            Walk in to our Erattupetta office or call us now. Loans are disbursed within minutes.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="tel:+919496161764"
                                className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-500 text-white px-8 py-4 text-sm tracking-widest uppercase font-bold transition-colors duration-300"
                            >
                                <Phone size={16} />
                                +91 94961 61764
                            </a>
                            <Link
                                href="/"
                                className="inline-flex items-center justify-center gap-2 border border-amber-700/40 text-amber-800 px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-amber-100 transition-colors duration-300"
                            >
                                ← Back to Group
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ── LIGHTBOX ── */}
            <AnimatePresence>
                {selectedIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedIndex(null)}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-10 cursor-zoom-out"
                    >
                        <motion.button
                            initial={{ scale: 0, rotate: -90 }}
                            animate={{ scale: 1, rotate: 0 }}
                            aria-label="Close"
                            className="absolute top-6 right-6 z-10 text-white/50 hover:text-white transition-colors"
                        >
                            <X size={40} />
                        </motion.button>

                        <button
                            type="button"
                            aria-label="Previous image"
                            onClick={(e) => { e.stopPropagation(); showPrev(); }}
                            className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-10 w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md flex items-center justify-center text-white transition-colors cursor-pointer"
                        >
                            <ChevronLeft className="w-6 h-6 md:w-7 md:h-7" />
                        </button>
                        <button
                            type="button"
                            aria-label="Next image"
                            onClick={(e) => { e.stopPropagation(); showNext(); }}
                            className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-10 w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md flex items-center justify-center text-white transition-colors cursor-pointer"
                        >
                            <ChevronRight className="w-6 h-6 md:w-7 md:h-7" />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            className="relative w-full max-w-5xl aspect-[4/3] md:aspect-video"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {galleryItems.map((item, i) => (
                                <Image
                                    key={i}
                                    src={item.src}
                                    alt={item.title}
                                    fill
                                    sizes="100vw"
                                    priority
                                    className={`object-contain transition-opacity duration-300 ${i === selectedIndex ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                                />
                            ))}
                        </motion.div>

                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-[0.3em] tabular-nums">
                            {selectedIndex + 1} / {galleryItems.length}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
