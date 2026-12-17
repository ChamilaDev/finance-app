// Motion presets for motion/react. Copy to src/lib/motion.ts. Wrap the app in <MotionConfig reducedMotion="user">.
// Fathom should feel like a native app: quick, physical, never floaty in the money screens.
import type { Transition, Variants } from 'motion/react';

export const ease = [0.2, 0.8, 0.2, 1] as const;
export const spring: Transition = { type: 'spring', stiffness: 380, damping: 34 };

/** Children of a screen rise in, staggered 60 ms */
export const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } } };
export const rise: Variants = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease } } };

/** Tab screens: soft cross-fade with a 12 px slide in the tab direction (dir = 1 right, -1 left) */
export const tabScreen: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: 12 * dir }),
  center: { opacity: 1, x: 0, transition: { duration: 0.28, ease } },
  exit: (dir: number) => ({ opacity: 0, x: -12 * dir, transition: { duration: 0.18 } })
};
/** Pushed screens (Send, Split, Goals): slide from the right like iOS, back slides out to the right */
export const pushScreen: Variants = {
  enter: { x: '100%' }, center: { x: 0, transition: spring }, exit: { x: '100%', transition: { duration: 0.25, ease } }
};
/** Steps inside Send */
export const step: Variants = {
  enter: (dir: number) => ({ opacity: 0, x: 40 * dir }), center: { opacity: 1, x: 0, transition: { duration: 0.3, ease } },
  exit: (dir: number) => ({ opacity: 0, x: -40 * dir, transition: { duration: 0.18 } })
};

export const sheet: Variants = { hidden: { y: '100%' }, show: { y: 0, transition: { duration: 0.45, ease } }, exit: { y: '100%', transition: { duration: 0.28, ease } } };
export const backdrop: Variants = { hidden: { opacity: 0 }, show: { opacity: 1 }, exit: { opacity: 0 } };
export const SHEET_CLOSE_DRAG = 80; // px dragged down before a sheet closes

export const toast: Variants = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0, transition: { duration: 0.35, ease } }, exit: { opacity: 0, y: 8, transition: { duration: 0.2 } } };
export const TOAST_MS = 2000;

/** Counting numbers */
export const COUNT_UP_MS = 900;        // first load
export const COUNT_SWITCH_MS = 600;    // switching account
export const COUNT_UPDATE_MS = 400;        // a total changing after an edit
export const easeOutCubic = (p: number) => 1 - Math.pow(1 - p, 3);

/** Durations used by specific pieces */
export const RING_MS = 800;
export const BAR_MS = 1100;
export const CARD_FLIP_MS = 700;
export const FACE_SCAN_MS = 1500;
export const SENDING_MS = 1100;
export const SLIDE_CONFIRM_AT = 0.85; // fraction of the track the knob must pass

/** Screens that aren't pushed. over = a pushed screen is arriving or leaving on top, so shift aside like iOS; otherwise fade. */
export const baseScreen: Variants = {
  enter: (over: boolean) => (over ? { x: '-24%', opacity: 1 } : { x: 0, opacity: 0 }),
  center: { x: 0, opacity: 1, transition: { duration: 0.3, ease } },
  exit: (over: boolean) =>
    over ? { x: '-24%', transition: { duration: 0.45, ease } } : { opacity: 0, transition: { duration: 0.2 } }
};
