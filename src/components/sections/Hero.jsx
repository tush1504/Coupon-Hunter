'use client';
import { motion } from 'framer-motion';
import { LocationPicker } from '@/components/shared/LocationPicker';
import { fadeUp, staggerContainer } from '@/lib/animations';

export function Hero() {
  return (
    <section className="min-h-[60vh] flex items-center justify-center px-4 py-16">
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="text-center max-w-2xl mx-auto"
      >
        <motion.div variants={fadeUp}>
          <span className="text-xs font-semibold px-3 py-1.5 rounded-full border border-orange/30 bg-orange/10 text-orange mb-6 inline-block">
            Powered by Swiggy MCP
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          className="text-5xl md:text-7xl font-bold leading-tight mb-4"
        >
          Find the{' '}
          <span className="text-gradient">cheapest meal</span>
          {' '}near you.
        </motion.h1>

        <motion.p
          variants={fadeUp}
          className="text-lg text-[var(--text-secondary)] mb-10 max-w-md mx-auto"
        >
          Real Swiggy prices. Your actual coupons. Zero guesswork.
        </motion.p>

        <motion.div variants={fadeUp} className="flex justify-center">
          <LocationPicker />
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="text-xs text-[var(--text-muted)] mt-6"
        >
          No signup needed for public prices · Login to unlock personalised coupons
        </motion.p>
      </motion.div>
    </section>
  );
}
