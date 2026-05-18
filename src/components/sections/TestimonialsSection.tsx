'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/Container';
import { TestimonialCard } from '@/components/ui/TestimonialCard';

const TESTIMONIALS = [
  {
    id: '1',
    name: 'Sarah Ali',
    role: 'Founder',
    company: 'U-Snoop Technologies',
    quote:
      'Hanzla transformed our brand identity with a design that perfectly captured our vision. Highly professional and creative.',
  },
  {
    id: '2',
    name: 'Mike Chen',
    role: 'Marketing Director',
    company: 'Marketing with Harry',
    quote:
      'Outstanding social media designs that boosted our engagement by 300%. True creative partner.',
  },
  {
    id: '3',
    name: 'Emma Davis',
    role: 'Restaurant Owner',
    company: 'Fine Dining Bistro',
    quote:
      'The menu design was elegant and elevated our dining experience. Customers noticed immediately.',
  },
  {
    id: '4',
    name: 'John Smith',
    role: 'CEO',
    company: 'Linnaro Software',
    quote:
      'Hanzla\'s web design skills are exceptional. Our site now looks modern and functions flawlessly.',
  },
  {
    id: '5',
    name: 'Lisa Wong',
    role: 'Creative Director',
    company: 'Justin Creative Studio',
    quote:
      'Working with Hanzla was a pleasure. His attention to detail and creativity exceeded our expectations.',
  },
  {
    id: '6',
    name: 'David Lee',
    role: 'Product Manager',
    company: 'Nouvo Simplex',
    quote:
      'Hanzla delivered a stunning app interface that our users love. Highly recommend his services.',
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-16 sm:py-24 bg-bg-secondary">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12 sm:mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary mb-4">
            Client Testimonials
          </h2>
          <p className="text-lg text-text-secondary">
            What my clients have to say
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <TestimonialCard {...testimonial} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
