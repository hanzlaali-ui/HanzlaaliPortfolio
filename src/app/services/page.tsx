'use client';

import { Container } from '@/components/layout/Container';
import { ServiceCard } from '@/components/ui/ServiceCard';
import { SERVICES } from '@/lib/constants';
import { motion } from 'framer-motion';

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="py-12 sm:py-20 border-b border-border">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-text-primary mb-4">
              Services
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl">
              Comprehensive design solutions tailored to your unique needs
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="py-12 sm:py-20">
        <Container>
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

      {/* CTA */}
      <section className="py-16 sm:py-24 bg-bg-secondary">
        <Container className="max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-text-primary mb-6">
              Let&apos;s Create Together
            </h2>
            <p className="text-lg text-text-secondary mb-8">
              Ready to bring your vision to life? Contact me to discuss your project.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 rounded-lg bg-accent text-accent-text font-medium hover:bg-blue-600 transition-colors"
            >
              Get Started
            </a>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
