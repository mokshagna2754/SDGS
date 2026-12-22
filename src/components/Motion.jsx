// Small framer-motion wrappers shared by interactive sections.
// They never hide content on the first render, so prerendered HTML stays fully visible to crawlers.
import { AnimatePresence, MotionConfig, motion } from "framer-motion";

export const EASE = [0.22, 0.7, 0.15, 1];

/** Respects the visitor's "reduce motion" setting for every animation inside. */
export function MotionRoot({ children }) {
  return <MotionConfig reducedMotion="user" transition={{ duration: 0.5, ease: EASE }}>{children}</MotionConfig>;
}

// Cut styles for <Swap>. Functions receive the direction passed as `dir` (1 forward, -1 back).
const CUTS = {
  // Curtain wipe from left to right: used when switching to a different subject.
  wipe: {
    i: { clipPath: "inset(0 100% 0 0)" },
    a: { clipPath: "inset(0 0% 0 0)", transition: { duration: 0.6, ease: EASE, staggerChildren: 0.03, delayChildren: 0.15 } },
    e: { opacity: 0, transition: { duration: 0.14 } }
  },
  // Direction-aware slide: used between years / tabs.
  slide: {
    i: (d) => ({ opacity: 0, x: 32 * d }),
    a: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE, staggerChildren: 0.03, delayChildren: 0.06 } },
    e: (d) => ({ opacity: 0, x: -32 * d, transition: { duration: 0.16 } })
  }
};

/** Re-animates its children with a "cut" whenever `k` changes. Static on first render (SSR safe). */
export function Swap({ k, cut = "wipe", dir = 1, className, children, ...rest }) {
  return (
    <AnimatePresence mode="wait" initial={false} custom={dir}>
      <motion.div key={k} className={className} custom={dir} variants={CUTS[cut]} initial="i" animate="a" exit="e" {...rest}>
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

/** Variants for children of <Swap>: they rise in one after another (stagger comes from the Swap). */
export const rise = { i: { opacity: 0, y: 10 }, a: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } } };
export const pop = { i: { opacity: 0, scale: 0.6, rotate: -30 }, a: { opacity: 1, scale: 1, rotate: 0, transition: { duration: 0.7, ease: EASE } } };
export const group = { a: { transition: { staggerChildren: 0.035 } } };
