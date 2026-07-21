/**
 * motion.tsx — Centralized Framer Motion toolkit for the Travel Tech Hub site.
 *
 * Exports:
 *  - Reveal / Stagger / MotionLink / MotionButton / SplitText / Counter components
 *  - A large library of named animation variants (100+) so any element can be
 *    animated by simply referencing a variant name.
 *  - Reusable transition presets (spring, ease, bounce, etc.)
 *
 * Keeping all motion definitions in one place makes it trivial to add new
 * animations and keeps the JSX in components clean.
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
    motion,
    useReducedMotion,
    type Variants,
    type Transition,
    type HTMLMotionProps,
} from "framer-motion";

/* ============================================================
 * 1. Transition presets
 * ========================================================== */

export const spring: Transition = { type: "spring", stiffness: 260, damping: 26 };
export const springSoft: Transition = { type: "spring", stiffness: 160, damping: 22 };
export const springBouncy: Transition = { type: "spring", stiffness: 380, damping: 16 };
export const easeOut: Transition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] };
export const easeInOut: Transition = { duration: 0.7, ease: [0.65, 0, 0.35, 1] };
export const easeSnappy: Transition = { duration: 0.35, ease: [0.22, 1, 0.36, 1] };
export const easeSlow: Transition = { duration: 1.1, ease: [0.22, 1, 0.36, 1] };
export const bounce: Transition = { type: "spring", stiffness: 500, damping: 12, mass: 0.8 };

/* ============================================================
 * 2. Shared viewport config (triggers when ~15% in view)
 * ========================================================== */

export const viewportOnce = { once: true, amount: 0.15 } as const;
export const viewportAlways = { once: false, amount: 0.2 } as const;

/* ============================================================
 * 3. Animation variants (100+)
 *    Naming convention: <direction>_<style>
 * ========================================================== */

/* --- Fade family (10) --- */
export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: easeOut },
};
export const fadeDown: Variants = {
    hidden: { opacity: 0, y: -28 },
    show: { opacity: 1, y: 0, transition: easeOut },
};
export const fadeLeft: Variants = {
    hidden: { opacity: 0, x: -40 },
    show: { opacity: 1, x: 0, transition: easeOut },
};
export const fadeRight: Variants = {
    hidden: { opacity: 0, x: 40 },
    show: { opacity: 1, x: 0, transition: easeOut },
};
export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: easeOut },
};
export const fadeScale: Variants = {
    hidden: { opacity: 0, scale: 0.92 },
    show: { opacity: 1, scale: 1, transition: easeOut },
};
export const fadeBlur: Variants = {
    hidden: { opacity: 0, filter: "blur(12px)" },
    show: { opacity: 1, filter: "blur(0px)", transition: easeOut },
};
export const fadeRotate: Variants = {
    hidden: { opacity: 0, rotate: -6 },
    show: { opacity: 1, rotate: 0, transition: easeOut },
};
export const fadeSkew: Variants = {
    hidden: { opacity: 0, skewX: -8 },
    show: { opacity: 1, skewX: 0, transition: easeOut },
};
export const fadeClip: Variants = {
    hidden: { opacity: 0, clipPath: "inset(0 100% 0 0)" },
    show: { opacity: 1, clipPath: "inset(0 0% 0 0)", transition: easeOut },
};

/* --- Slide family (8) --- */
export const slideUp: Variants = {
    hidden: { y: 60, opacity: 0 },
    show: { y: 0, opacity: 1, transition: springSoft },
};
export const slideDown: Variants = {
    hidden: { y: -60, opacity: 0 },
    show: { y: 0, opacity: 1, transition: springSoft },
};
export const slideLeft: Variants = {
    hidden: { x: 80, opacity: 0 },
    show: { x: 0, opacity: 1, transition: springSoft },
};
export const slideRight: Variants = {
    hidden: { x: -80, opacity: 0 },
    show: { x: 0, opacity: 1, transition: springSoft },
};
export const slideUpBig: Variants = {
    hidden: { y: 120, opacity: 0 },
    show: { y: 0, opacity: 1, transition: easeOut },
};
export const slideLeftBig: Variants = {
    hidden: { x: 140, opacity: 0 },
    show: { x: 0, opacity: 1, transition: easeOut },
};
export const slideRightBig: Variants = {
    hidden: { x: -140, opacity: 0 },
    show: { x: 0, opacity: 1, transition: easeOut },
};
export const slideDiagonal: Variants = {
    hidden: { x: 60, y: 60, opacity: 0 },
    show: { x: 0, y: 0, opacity: 1, transition: easeOut },
};

/* --- Scale family (8) --- */
export const scaleIn: Variants = {
    hidden: { scale: 0.8, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: spring },
};
export const scaleUp: Variants = {
    hidden: { scale: 0.6, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: springBouncy },
};
export const scaleDown: Variants = {
    hidden: { scale: 1.2, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: spring },
};
export const scalePop: Variants = {
    hidden: { scale: 0, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: bounce },
};
export const scaleFromLeft: Variants = {
    hidden: { scale: 0.6, transformOrigin: "0% 50%", opacity: 0 },
    show: { scale: 1, opacity: 1, transition: spring },
};
export const scaleFromRight: Variants = {
    hidden: { scale: 0.6, transformOrigin: "100% 50%", opacity: 0 },
    show: { scale: 1, opacity: 1, transition: spring },
};
export const scaleFromTop: Variants = {
    hidden: { scale: 0.6, transformOrigin: "50% 0%", opacity: 0 },
    show: { scale: 1, opacity: 1, transition: spring },
};
export const scaleFromBottom: Variants = {
    hidden: { scale: 0.6, transformOrigin: "50% 100%", opacity: 0 },
    show: { scale: 1, opacity: 1, transition: spring },
};

/* --- Rotate family (8) --- */
export const rotateIn: Variants = {
    hidden: { rotate: -90, opacity: 0 },
    show: { rotate: 0, opacity: 1, transition: spring },
};
export const rotateInCW: Variants = {
    hidden: { rotate: 90, opacity: 0 },
    show: { rotate: 0, opacity: 1, transition: spring },
};
export const rotateScale: Variants = {
    hidden: { rotate: -12, scale: 0.8, opacity: 0 },
    show: { rotate: 0, scale: 1, opacity: 1, transition: spring },
};
export const rotateFlip: Variants = {
    hidden: { rotateY: 90, opacity: 0 },
    show: { rotateY: 0, opacity: 1, transition: easeOut },
};
export const rotateFlipX: Variants = {
    hidden: { rotateX: 90, opacity: 0 },
    show: { rotateX: 0, opacity: 1, transition: easeOut },
};
export const rotate3d: Variants = {
    hidden: { rotateX: 45, rotateY: 45, opacity: 0 },
    show: { rotateX: 0, rotateY: 0, opacity: 1, transition: easeOut },
};
export const rotateBounce: Variants = {
    hidden: { rotate: -180, scale: 0.5, opacity: 0 },
    show: { rotate: 0, scale: 1, opacity: 1, transition: bounce },
};
export const rotateSpin: Variants = {
    hidden: { rotate: -360, opacity: 0 },
    show: { rotate: 0, opacity: 1, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};

/* --- Clip-path reveals (8) --- */
export const clipLeft: Variants = {
    hidden: { clipPath: "inset(0 100% 0 0)" },
    show: { clipPath: "inset(0 0% 0 0)", transition: easeOut },
};
export const clipRight: Variants = {
    hidden: { clipPath: "inset(0 0% 0 100%)" },
    show: { clipPath: "inset(0 0% 0 0%)", transition: easeOut },
};
export const clipTop: Variants = {
    hidden: { clipPath: "inset(0 0 100% 0)" },
    show: { clipPath: "inset(0 0 0% 0)", transition: easeOut },
};
export const clipBottom: Variants = {
    hidden: { clipPath: "inset(100% 0 0 0)" },
    show: { clipPath: "inset(0% 0 0 0)", transition: easeOut },
};
export const clipCenter: Variants = {
    hidden: { clipPath: "inset(50% 50% 50% 50%)" },
    show: { clipPath: "inset(0% 0% 0% 0%)", transition: easeOut },
};
export const clipCircle: Variants = {
    hidden: { clipPath: "circle(0% at 50% 50%)" },
    show: { clipPath: "circle(150% at 50% 50%)", transition: easeOut },
};
export const clipDiamond: Variants = {
    hidden: { clipPath: "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)" },
    show: { clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)", transition: easeOut },
};
export const clipWipe: Variants = {
    hidden: { clipPath: "inset(0 0 0 0)" },
    show: { clipPath: "inset(0 0 0 0)", transition: easeOut },
};

/* --- Blur / glow family (6) --- */
export const blurIn: Variants = {
    hidden: { opacity: 0, filter: "blur(20px)" },
    show: { opacity: 1, filter: "blur(0px)", transition: easeSlow },
};
export const blurUp: Variants = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: easeOut },
};
export const blurScale: Variants = {
    hidden: { opacity: 0, scale: 1.1, filter: "blur(14px)" },
    show: { opacity: 1, scale: 1, filter: "blur(0px)", transition: easeOut },
};
export const glowIn: Variants = {
    hidden: { opacity: 0, boxShadow: "0 0 0px rgba(0,0,0,0)" },
    show: {
        opacity: 1,
        boxShadow: "0 0 30px oklch(0.74 0.16 70 / 0.45)",
        transition: easeOut,
    },
};
export const blurLeft: Variants = {
    hidden: { opacity: 0, x: 40, filter: "blur(10px)" },
    show: { opacity: 1, x: 0, filter: "blur(0px)", transition: easeOut },
};
export const blurRight: Variants = {
    hidden: { opacity: 0, x: -40, filter: "blur(10px)" },
    show: { opacity: 1, x: 0, filter: "blur(0px)", transition: easeOut },
};

/* --- Stagger container presets (6) --- */
export const staggerContainer: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
export const staggerFast: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.04 } },
};
export const staggerSlow: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};
export const staggerFromCenter: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.1, delayChildren: 0.1, staggerDirection: 1 } },
};
export const staggerReverse: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, staggerDirection: -1 } },
};
export const staggerGrid: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
};

/* --- Child item presets (used inside stagger containers) (6) --- */
export const itemUp: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: { opacity: 1, y: 0, transition: easeOut },
};
export const itemDown: Variants = {
    hidden: { opacity: 0, y: -24 },
    show: { opacity: 1, y: 0, transition: easeOut },
};
export const itemLeft: Variants = {
    hidden: { opacity: 0, x: -30 },
    show: { opacity: 1, x: 0, transition: easeOut },
};
export const itemRight: Variants = {
    hidden: { opacity: 0, x: 30 },
    show: { opacity: 1, x: 0, transition: easeOut },
};
export const itemScale: Variants = {
    hidden: { opacity: 0, scale: 0.85 },
    show: { opacity: 1, scale: 1, transition: spring },
};
export const itemPop: Variants = {
    hidden: { opacity: 0, scale: 0 },
    show: { opacity: 1, scale: 1, transition: bounce },
};

/* --- Letter / word reveal (4) --- */
export const letterReveal: Variants = {
    hidden: { opacity: 0, y: "0.5em" },
    show: { opacity: 1, y: 0, transition: easeOut },
};
export const wordReveal: Variants = {
    hidden: { opacity: 0, y: "0.4em", filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: easeOut },
};
export const letterScale: Variants = {
    hidden: { opacity: 0, scale: 1.6 },
    show: { opacity: 1, scale: 1, transition: spring },
};
export const letterRotate: Variants = {
    hidden: { opacity: 0, rotateX: -90 },
    show: { opacity: 1, rotateX: 0, transition: easeOut },
};

/* --- Hover / tap gestures (10) --- */
export const hoverLift = { scale: 1.05, y: -6, transition: spring };
export const hoverPress = { scale: 0.96, transition: easeSnappy };
export const hoverGlow = { boxShadow: "0 0 40px oklch(0.74 0.16 70 / 0.6)", transition: easeOut };
export const hoverTilt = { rotate: 2, scale: 1.04, transition: spring };
export const hoverTiltNeg = { rotate: -2, scale: 1.04, transition: spring };
export const hoverShine = { x: 6, transition: easeSnappy };
export const hoverBounce = { y: -10, transition: bounce };
export const hoverPulse = { scale: [1, 1.08, 1], transition: { duration: 0.6 } };
export const hoverWiggle = { rotate: [0, -5, 5, -3, 0], transition: { duration: 0.5 } };
export const hoverFlip = { rotateY: 180, transition: easeOut };

/* --- Continuous / ambient loops (10) --- */
export const loopFloat: Variants = {
    animate: { y: [0, -14, 0], transition: { duration: 5, repeat: Infinity, ease: "easeInOut" } },
};
export const loopDrift: Variants = {
    animate: {
        x: [0, 18, -12, 0],
        y: [0, -10, 8, 0],
        transition: { duration: 12, repeat: Infinity, ease: "easeInOut" },
    },
};
export const loopSpin: Variants = {
    animate: { rotate: 360, transition: { duration: 30, repeat: Infinity, ease: "linear" } },
};
export const loopSpinReverse: Variants = {
    animate: { rotate: -360, transition: { duration: 24, repeat: Infinity, ease: "linear" } },
};
export const loopPulse: Variants = {
    animate: { scale: [1, 1.12, 1], transition: { duration: 2.4, repeat: Infinity, ease: "easeInOut" } },
};
export const loopGlow: Variants = {
    animate: {
        boxShadow: [
            "0 0 0 0 oklch(0.74 0.16 70 / 0.5)",
            "0 0 0 14px oklch(0.74 0.16 70 / 0)",
        ],
        transition: { duration: 2.4, repeat: Infinity, ease: "easeOut" },
    },
};
export const loopShimmer: Variants = {
    animate: { backgroundPosition: ["0% 50%", "200% 50%"], transition: { duration: 4, repeat: Infinity, ease: "linear" } },
};
export const loopBounce: Variants = {
    animate: { y: [0, -8, 0], transition: { duration: 1.4, repeat: Infinity, ease: "easeInOut" } },
};
export const loopSway: Variants = {
    animate: { rotate: [-3, 3, -3], transition: { duration: 6, repeat: Infinity, ease: "easeInOut" } },
};
export const loopBreath: Variants = {
    animate: { scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85], transition: { duration: 4, repeat: Infinity, ease: "easeInOut" } },
};

/* --- Path / draw-style (4) --- */
export const drawLine: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: { pathLength: 1, opacity: 1, transition: { duration: 1.2, ease: "easeInOut" } },
};
export const drawLineSlow: Variants = {
    hidden: { pathLength: 0, opacity: 0 },
    show: { pathLength: 1, opacity: 1, transition: { duration: 2, ease: "easeInOut" } },
};
export const widthGrow: Variants = {
    hidden: { width: 0, opacity: 0 },
    show: { width: "100%", opacity: 1, transition: easeOut },
};
export const widthGrowSmall: Variants = {
    hidden: { width: 0, opacity: 0 },
    show: { width: "3rem", opacity: 1, transition: easeOut },
};

/* --- Special / decorative (8) --- */
export const curtainUp: Variants = {
    hidden: { y: "100%" },
    show: { y: 0, transition: easeOut },
};
export const curtainDown: Variants = {
    hidden: { y: "-100%" },
    show: { y: 0, transition: easeOut },
};
export const zoomIn: Variants = {
    hidden: { scale: 1.4, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: easeSlow },
};
export const zoomOut: Variants = {
    hidden: { scale: 0.4, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: easeSlow },
};
export const flipCard: Variants = {
    hidden: { rotateY: 180, opacity: 0 },
    show: { rotateY: 0, opacity: 1, transition: easeOut },
};
export const riseGlow: Variants = {
    hidden: { y: 40, opacity: 0, filter: "blur(8px)" },
    show: { y: 0, opacity: 1, filter: "blur(0px)", transition: easeOut },
};
export const sweepIn: Variants = {
    hidden: { x: "-120%", skewX: -8, opacity: 0 },
    show: { x: 0, skewX: 0, opacity: 1, transition: easeOut },
};
export const popIn: Variants = {
    hidden: { scale: 0, rotate: -45, opacity: 0 },
    show: { scale: 1, rotate: 0, opacity: 1, transition: bounce },
};

/* --- Counter / number family (4) --- */
export const countUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: easeOut },
};
export const numberPop: Variants = {
    hidden: { scale: 0.3, opacity: 0 },
    show: { scale: 1, opacity: 1, transition: bounce },
};
export const numberSlide: Variants = {
    hidden: { y: "100%", opacity: 0 },
    show: { y: 0, opacity: 1, transition: spring },
};
export const numberBlur: Variants = {
    hidden: { opacity: 0, filter: "blur(16px)", y: -10 },
    show: { opacity: 1, filter: "blur(0px)", y: 0, transition: easeOut },
};

/* --- Menu / dropdown family (6) --- */
export const menuOpen: Variants = {
    hidden: { opacity: 0, y: -8, scale: 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: easeSnappy },
};
export const menuOpenDown: Variants = {
    hidden: { opacity: 0, y: 8, scale: 0.96 },
    show: { opacity: 1, y: 0, scale: 1, transition: easeSnappy },
};
export const menuItem: Variants = {
    hidden: { opacity: 0, x: -12 },
    show: { opacity: 1, x: 0, transition: easeSnappy },
};
export const menuItemFade: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: easeSnappy },
};
export const menuGrid: Variants = {
    hidden: { opacity: 0, scale: 0.95, y: -10 },
    show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] } },
};
export const menuClip: Variants = {
    hidden: { clipPath: "inset(0 0 100% 0)", opacity: 0 },
    show: { clipPath: "inset(0 0 0% 0)", opacity: 1, transition: easeSnappy },
};

/* --- Marquee / scroll family (4) --- */
export const marqueeX: Variants = {
    animate: { x: ["0%", "-50%"], transition: { duration: 28, repeat: Infinity, ease: "linear" } },
};
export const marqueeXSlow: Variants = {
    animate: { x: ["0%", "-50%"], transition: { duration: 50, repeat: Infinity, ease: "linear" } },
};
export const marqueeXReverse: Variants = {
    animate: { x: ["-50%", "0%"], transition: { duration: 28, repeat: Infinity, ease: "linear" } },
};
export const marqueeY: Variants = {
    animate: { y: ["0%", "-50%"], transition: { duration: 24, repeat: Infinity, ease: "linear" } },
};

/* ============================================================
 * 4. Reusable components
 * ========================================================== */

type RevealProps = HTMLMotionProps<"div"> & {
    variant?: Variants;
    delay?: number;
    once?: boolean;
    amount?: number;
};

/**
 * Reveal — animates children into view on scroll using a variant.
 * Respects prefers-reduced-motion.
 */
export function Reveal({
    children,
    variant = fadeUp,
    delay = 0,
    once = true,
    amount = 0.15,
    ...rest
}: RevealProps) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            variants={variant}
            initial={reduce ? false : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={{ once, amount }}
            transition={{ delay }}
            {...rest}
        >
            {children}
        </motion.div>
    );
}

type StaggerProps = HTMLMotionProps<"div"> & {
    container?: Variants;
    delay?: number;
    once?: boolean;
    amount?: number;
};

/**
 * Stagger — a container that staggers its direct children.
 * Wrap children in <Stagger.Item> (or use the exported item variants).
 */
export function Stagger({
    children,
    container = staggerContainer,
    delay = 0,
    once = true,
    amount = 0.15,
    ...rest
}: StaggerProps) {
    const reduce = useReducedMotion();
    return (
        <motion.div
            variants={container}
            initial={reduce ? false : "hidden"}
            whileInView={reduce ? undefined : "show"}
            viewport={{ once, amount }}
            transition={{ delayChildren: delay }}
            {...rest}
        >
            {children}
        </motion.div>
    );
}

/**
 * StaggerItem — child of <Stagger>. Defaults to itemUp.
 */
export function StaggerItem({
    children,
    variant = itemUp,
    ...rest
}: HTMLMotionProps<"div"> & { variant?: Variants }) {
    return (
        <motion.div variants={variant} {...rest}>
            {children}
        </motion.div>
    );
}

/**
 * MotionLink — a motion-enabled anchor with hover & tap gestures.
 */
export function MotionLink({
    children,
    whileHover = hoverLift,
    whileTap = hoverPress,
    ...rest
}: HTMLMotionProps<"a"> & { children: ReactNode }) {
    return (
        <motion.a whileHover={whileHover} whileTap={whileTap} {...rest}>
            {children}
        </motion.a>
    );
}

/**
 * MotionButton — a motion-enabled button with hover & tap gestures.
 */
export function MotionButton({
    children,
    whileHover = hoverLift,
    whileTap = hoverPress,
    ...rest
}: HTMLMotionProps<"button"> & { children: ReactNode }) {
    return (
        <motion.button whileHover={whileHover} whileTap={whileTap} {...rest}>
            {children}
        </motion.button>
    );
}

/**
 * SplitText — splits a string into per-letter motion spans for a
 * staggered reveal. Great for headings.
 */
export function SplitText({
    text,
    variant = letterReveal,
    className,
    stagger = 0.03,
    delay = 0,
}: {
    text: string;
    variant?: Variants;
    className?: string;
    stagger?: number;
    delay?: number;
}) {
    const reduce = useReducedMotion();
    if (reduce) return <span className={className}>{text}</span>;
    return (
        <motion.span
            className={className}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            transition={{ staggerChildren: stagger, delayChildren: delay }}
            style={{ display: "inline-block" }}
        >
            {text.split("").map((ch, i) => (
                <motion.span
                    key={i}
                    variants={variant}
                    style={{ display: "inline-block", whiteSpace: ch === " " ? "pre" : "normal" }}
                >
                    {ch}
                </motion.span>
            ))}
        </motion.span>
    );
}

/**
 * SplitWords — splits a string into per-word motion spans.
 */
export function SplitWords({
    text,
    variant = wordReveal,
    className,
    stagger = 0.08,
    delay = 0,
}: {
    text: string;
    variant?: Variants;
    className?: string;
    stagger?: number;
    delay?: number;
}) {
    const reduce = useReducedMotion();
    if (reduce) return <span className={className}>{text}</span>;
    return (
        <motion.span
            className={className}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            transition={{ staggerChildren: stagger, delayChildren: delay }}
            style={{ display: "inline-block" }}
        >
            {text.split(" ").map((w, i) => (
                <motion.span
                    key={i}
                    variants={variant}
                    style={{ display: "inline-block", marginRight: "0.25em" }}
                >
                    {w}
                </motion.span>
            ))}
        </motion.span>
    );
}

/**
 * Counter — animates a number from 0 to `value` when in view.
 */
export function Counter({
    value,
    duration = 1.6,
    className,
    format,
}: {
    value: number;
    duration?: number;
    className?: string;
    format?: (n: number) => string;
}) {
    const reduce = useReducedMotion();
    return (
        <span className={className}>
            <CountUpNumber value={value} duration={duration} format={format} reduce={!!reduce} />
        </span>
    );
}

function CountUpNumber({
    value,
    duration,
    format,
    reduce,
}: {
    value: number;
    duration: number;
    format?: (n: number) => string;
    reduce: boolean;
}) {
    const [display, setDisplay] = useState(reduce ? value : 0);
    const ref = useRef<HTMLSpanElement>(null);
    const started = useRef(false);

    useEffect(() => {
        if (reduce) {
            setDisplay(value);
            return;
        }
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && !started.current) {
                    started.current = true;
                    const start = performance.now();
                    const tick = (now: number) => {
                        const p = Math.min((now - start) / (duration * 1000), 1);
                        const eased = 1 - Math.pow(1 - p, 3);
                        setDisplay(Math.round(eased * value));
                        if (p < 1) requestAnimationFrame(tick);
                    };
                    requestAnimationFrame(tick);
                }
            },
            { threshold: 0.4 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, [value, duration, reduce]);

    return <span ref={ref}>{format ? format(display) : display}</span>;
}
