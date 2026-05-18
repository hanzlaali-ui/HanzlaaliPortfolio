'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

export function HeroSection() {

  return (
    <section className="relative py-20 sm:py-32 overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-accent via-transparent to-transparent" />
      </div>

      <Container>
        <motion.div
          className="max-w-3xl mx-auto text-center"
          variants={containerVariants}
          initial={false}
          animate="visible"
        >
          {/* Name */}
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-text-primary mb-6 leading-tight"
            variants={itemVariants}
          >
            Hanzla Ali
          </motion.h1>

          {/* Tagline */}
          <motion.p
            className="text-xl sm:text-2xl text-text-secondary mb-8 leading-relaxed"
            variants={itemVariants}
          >
            Designer Crafting Visual Clarity and Brand Impact
          </motion.p>

          {/* Value Proposition */}
          <motion.div
            className="grid sm:grid-cols-3 gap-6 sm:gap-8 mb-12 py-8 border-y border-border"
            variants={itemVariants}
          >
            <div>
              <p className="text-text-muted text-sm uppercase tracking-wide mb-1">
                What I Do
              </p>
              <p className="text-text-primary font-semibold">
                Design solutions that work
              </p>
            </div>
            <div>
              <p className="text-text-muted text-sm uppercase tracking-wide mb-1">
                Who I Help
              </p>
              <p className="text-text-primary font-semibold">
                Brands and Creatives
              </p>
            </div>
            <div>
              <p className="text-text-muted text-sm uppercase tracking-wide mb-1">
                Why Different
              </p>
              <p className="text-text-primary font-semibold">
                Clarity over complexity
              </p>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div className="flex gap-4 justify-center" variants={itemVariants}>
            <Link href="/portfolio">
              <Button variant="primary" size="lg">
                View My Work
              </Button>
            </Link>
            <Link href="/contact">
              <Button variant="secondary" size="lg">
                Get In Touch
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
