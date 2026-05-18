'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/Container';
import { ProjectCard } from '@/components/ui/ProjectCard';

// Placeholder featured projects
const FEATURED_PROJECTS = [
  {
    id: '1',
    title: 'E-Commerce Platform Redesign',
    slug: 'ecommerce-redesign',
    image: '/images/projects/Ecommerce.png',
    category: 'Web Design',
    shortDescription: 'Modern e-commerce web design with improved UX',
  },
  {
    id: '2',
    title: 'SaaS Dashboard',
    slug: 'saas-dashboard',
    image: '/images/projects/Saas%20Dashboard.png',
    category: 'UI/UX Design',
    shortDescription: 'Intuitive dashboard UI/UX design for analytics platform',
  },
  {
    id: '3',
    title: 'Agency Portfolio Website',
    slug: 'agency-portfolio',
    image: '/images/projects/Agency%20Portfolio.png',
    category: 'Web Development',
    shortDescription: 'Full-stack portfolio site with React & Next.js',
  },
  {
    id: '4',
    title: 'Modern Brand Identity',
    slug: 'modern-brand-identity',
    image: '/images/projects/Modern%20Brand%20Identity.png',
    category: 'Branding',
    shortDescription: 'Complete brand identity system for tech startup',
  },
  {
    id: '5',
    title: 'Social Campaign 2024',
    slug: 'social-campaign-2024',
    image: '/images/projects/Social%20Campaign.png',
    category: 'Social Media',
    shortDescription: 'Engaging social media content series',
  },
];

export function FeaturedProjectsSection() {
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
            Featured Work
          </h2>
          <p className="text-lg text-text-secondary">
            A selection of recent projects that showcase my design approach
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {FEATURED_PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
