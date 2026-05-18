'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/Container';
import { Button } from '@/components/ui/Button';
import { SITE_METADATA } from '@/lib/constants';
import Link from 'next/link';

export function ContactSection() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary mb-6">
            Ready to Work Together?
          </h2>

          <p className="text-lg text-text-secondary mb-8 leading-relaxed">
            I&apos;m always interested in hearing about new projects and opportunities.
            Let&apos;s create something amazing together.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Link href="/contact">
              <Button variant="primary" size="lg">
                Start a Project
              </Button>
            </Link>
            <a
              href={`https://wa.me/${SITE_METADATA.phone.replace(/\D/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="secondary" size="lg">
                Chat on WhatsApp
              </Button>
            </a>
          </div>

          <p className="text-sm text-text-muted">
            💬 I typically reply within 1–12 hours
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
