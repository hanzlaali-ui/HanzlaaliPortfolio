'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/Container';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { SERVICES } from '@/lib/constants';

export function ServicesSection() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary mb-4">
            Services
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl">
            Comprehensive design solutions according to your needs
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <ServiceCard
                title={service.title}
                description={service.description}
              />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
