import { motion } from 'framer-motion';

interface StampOverlayProps {
  variant: 'correct' | 'wrong' | 'alternate' | 'bonus';
  text: string;
  subtext?: string;
}

const STYLES = {
  correct: 'text-emerald-700 bg-emerald-50/95 border-emerald-700',
  wrong: 'text-red-700 bg-red-50/95 border-red-700',
  alternate: 'text-amber-700 bg-amber-50/95 border-amber-700',
  bonus: 'text-indigo-700 bg-indigo-50/95 border-indigo-700',
};

export function StampOverlay({ variant, text, subtext }: StampOverlayProps) {
  return (
    <motion.div
      initial={{ scale: 2.35, opacity: 0, rotate: -22 }}
      animate={{ scale: 1, opacity: 1, rotate: -6 }}
      transition={{
        type: 'spring',
        stiffness: 420,
        damping: 20,
        mass: 0.75,
      }}
      className={`rubber-stamp inline-flex flex-col items-center rounded-xl px-4 py-1.5 font-extrabold select-none ${STYLES[variant]}`}
    >
      <span className="text-sm sm:text-base tracking-widest leading-tight">{text}</span>
      {subtext && (
        <span className="text-[10px] font-mono font-bold opacity-80 tracking-normal normal-case">
          {subtext}
        </span>
      )}
    </motion.div>
  );
}
