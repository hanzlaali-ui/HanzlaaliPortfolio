'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/Container';
import { STATS } from '@/lib/constants';

export function StatsSection() {
  return (
    <section className="py-16 sm:py-24 border-t border-b border-border bg-bg-secondary">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {STATS.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <p className="text-4xl sm:text-5xl font-bold text-accent mb-2">
                {stat.value}
              </p>
              <p className="text-sm sm:text-base text-text-secondary">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
