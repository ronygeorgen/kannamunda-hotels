"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LAST_ACTIVE_KEY } from "@/lib/intro";

/**
 * Intro screen shown on a fresh load / reload of the home page:
 *   1. Soft off-white screen, K logo in the centre gently pulsing ("beep")
 *   2. Logo rises and the tagline appears underneath it
 *   3. Tagline fades, the logo flies up into the navbar logo spot while the screen fades away
 * It lives in the root layout, so clicking back to Home later does not replay it.
 * Whether it plays on a given load is decided by the early script in layout.tsx (see lib/intro.ts):
 * arriving from outside the site, or reloading after a long time away, plays it; quick reloads don't.
 */
type Phase = "logo" | "tagline" | "fly" | "done";

/* ── Shared intro state, so other components can react to it ──
 *  0 = intro playing, 1 = intro lifting (page revealing), 2 = finished (logo has landed) */
let stage = 0;
const listeners = new Set<() => void>();
function setStage(next: number) {
    if (next <= stage) return;
    stage = next;
    listeners.forEach((l) => l());
}
function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}
/** True once the intro starts lifting (or was never shown). Used by the home hero text. */
export function useIntroDone() {
    return useSyncExternalStore(subscribe, () => stage >= 1, () => false);
}
/** True once the flying logo has landed in the navbar (or the intro was never shown). */
export function useIntroFinished() {
    return useSyncExternalStore(subscribe, () => stage >= 2, () => false);
}

const BG = "#EFEAE5"; // a little darker than white, warm
const LOGO_SIZE = 96; // px — the navbar logo is 48px, so it lands at half scale
const EASE = [0.22, 1, 0.36, 1] as const;

const TIMINGS = {
    normal: { logo: 1800, tagline: 2600 },
    reduced: { logo: 500, tagline: 1400 },
};

export function IntroSplash() {
    const pathname = usePathname();
    const reduceMotion = useReducedMotion();
    // Decided once on first render: only a fresh load of "/" shows the intro.
    const [phase, setPhase] = useState<Phase>(() => (pathname === "/" ? "logo" : "done"));
    const [flyTo, setFlyTo] = useState({ x: 0, y: 0, scale: 1 });
    const logoRef = useRef<HTMLDivElement>(null);

    // Follow the early decision made in <head> (layout.tsx) for this page load.
    useEffect(() => {
        if (phase !== "logo") return;
        if ((window as Window & { __kmShowIntro?: boolean }).__kmShowIntro === false) setPhase("done");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Remember when the visitor was last active on the site (used to spot "away too long").
    useEffect(() => {
        let lastWrite = 0;
        const markActive = () => {
            const now = Date.now();
            if (now - lastWrite < 15000) return; // at most every 15s
            lastWrite = now;
            try {
                localStorage.setItem(LAST_ACTIVE_KEY, String(now));
            } catch {
                /* storage blocked */
            }
        };
        const events = ["pointerdown", "keydown", "scroll", "touchstart"] as const;
        events.forEach((e) => window.addEventListener(e, markActive, { passive: true }));
        return () => events.forEach((e) => window.removeEventListener(e, markActive));
    }, []);

    // Never shown on this load → everything can show straight away.
    useEffect(() => {
        if (phase === "done") setStage(2);
    }, [phase]);

    // Step: logo → tagline → fly.
    useEffect(() => {
        if (phase !== "logo" && phase !== "tagline") return;
        const t = reduceMotion ? TIMINGS.reduced : TIMINGS.normal;
        const timer = setTimeout(
            () => (phase === "logo" ? setPhase("tagline") : startFly()),
            phase === "logo" ? t.logo : t.tagline
        );
        return () => clearTimeout(timer);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [phase, reduceMotion]);

    // Stop the page scrolling behind the intro.
    useEffect(() => {
        if (phase === "done") return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previous;
        };
    }, [phase]);

    /** Work out where the navbar logo is, then send our logo there. */
    function startFly() {
        if (phase === "fly" || phase === "done") return;
        const from = logoRef.current?.getBoundingClientRect();
        const to = document.querySelector<HTMLElement>("[data-nav-logo]")?.getBoundingClientRect();
        if (from && to && to.width > 0 && !reduceMotion) {
            setFlyTo({
                x: to.left + to.width / 2 - (from.left + from.width / 2),
                y: to.top + to.height / 2 - (from.top + from.height / 2),
                scale: to.width / from.width,
            });
        }
        setStage(1); // hero text can start animating now
        setPhase("fly");
    }

    function finish() {
        setStage(2); // navbar logo takes over
        setPhase("done");
    }

    if (phase === "done") return null;

    const flying = phase === "fly";
    const showTagline = phase === "tagline" || flying;

    return (
        <div
            role="presentation"
            data-intro-splash
            onClick={startFly}
            className="fixed inset-0 z-[200] flex items-center justify-center cursor-pointer"
        >
            {/* Background — fades away while the logo flies to the navbar */}
            <motion.div
                className="absolute inset-0"
                style={{ backgroundColor: BG }}
                initial={{ opacity: 1 }}
                animate={{ opacity: flying ? 0 : 1 }}
                transition={{ duration: 0.8, delay: flying ? 0.25 : 0, ease: EASE }}
                onAnimationComplete={() => {
                    // With reduced motion there is no flight, so finish when the fade ends.
                    if (flying && reduceMotion) finish();
                }}
            />

            <div className="relative flex flex-col items-center px-6 text-center">
                {/* Logo: moves up smoothly when the tagline appears (layout) */}
                <motion.div layout transition={{ layout: { duration: 0.7, ease: EASE } }}>
                    {/* Flight to the navbar */}
                    <motion.div
                        ref={logoRef}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={flying ? (reduceMotion ? { opacity: 0 } : { opacity: 1, ...flyTo }) : { opacity: 1, scale: 1, x: 0, y: 0 }}
                        transition={flying ? { duration: 0.9, ease: [0.65, 0, 0.35, 1] } : { duration: 0.5, ease: EASE }}
                        onAnimationComplete={() => {
                            if (flying && !reduceMotion) finish();
                        }}
                    >
                        {/* Gentle "beep" pulse — only while the logo is alone on screen */}
                        <motion.div
                            animate={phase !== "logo" || reduceMotion ? { scale: 1 } : { scale: [1, 1.09, 1, 1.05, 1] }}
                            transition={
                                phase !== "logo" || reduceMotion
                                    ? { duration: 0.4, ease: "easeOut" }
                                    : { duration: 1.7, times: [0, 0.18, 0.36, 0.52, 0.7], repeat: Infinity, ease: "easeInOut" }
                            }
                            className="relative rounded-full overflow-hidden shadow-xl shadow-maroon/25"
                            style={{ width: LOGO_SIZE, height: LOGO_SIZE }}
                        >
                            <Image
                                src="/common/Kannamunda-logo_2.webp"
                                alt="Kannamundayil Group"
                                fill
                                sizes="96px"
                                className="object-cover object-[57%_center] scale-[1.15]"
                                priority
                            />
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* Tagline: stays in the layout while fading, so the logo doesn't jump */}
                <AnimatePresence>
                    {showTagline && (
                        <motion.div
                            key="tagline"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: flying ? 0 : 1 }}
                            transition={{ duration: flying ? 0.3 : 0.4 }}
                            className="mt-8 md:mt-10"
                        >
                            <motion.p
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.25, duration: 0.7, ease: EASE }}
                                className="font-serif text-3xl md:text-5xl text-ink leading-tight"
                            >
                                Welcome to Kannamundayil
                                <br className="md:hidden" /> Group of Companies
                            </motion.p>
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: "3rem" }}
                                transition={{ delay: 0.6, duration: 0.6, ease: EASE }}
                                className="h-[2px] bg-maroon mx-auto my-5 md:my-6"
                            />
                            <motion.p
                                initial={{ opacity: 0, y: 12 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.75, duration: 0.7, ease: EASE }}
                                className="font-serif italic text-xl md:text-2xl text-maroon"
                            >
                                Where elegance meets luxury
                            </motion.p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
