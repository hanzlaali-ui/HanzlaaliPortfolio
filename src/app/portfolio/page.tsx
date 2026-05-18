'use client';

import { useState } from 'react';
import { Container } from '@/components/layout/Container';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { FilterTabs } from '@/components/ui/FilterTabs';
import { PORTFOLIO_CATEGORIES } from '@/lib/constants';
import { motion } from 'framer-motion';

// Placeholder portfolio data
const PORTFOLIO = [
  {
    id: '1',
    title: 'E-Commerce Platform Redesign',
    slug: 'ecommerce-redesign',
    category: 'web-design',
    image: '/images/projects/Ecommerce.png',
    shortDescription: 'Modern e-commerce web design with improved UX',
  },
  {
    id: '2',
    title: 'SaaS Dashboard',
    slug: 'saas-dashboard',
    category: 'ui-ux',
    image: '/images/projects/Saas%20Dashboard.png',
    shortDescription: 'Intuitive dashboard UI/UX design for analytics platform',
  },
  {
    id: '3',
    title: 'Agency Portfolio Website',
    slug: 'agency-portfolio',
    category: 'web-development',
    image: '/images/projects/Agency%20Portfolio.png',
    shortDescription: 'Fully developed portfolio site with React & Next.js',
  },
  {
    id: '4',
    title: 'Mobile App UI Design',
    slug: 'mobile-app-ui',
    category: 'ui-ux',
    image: '/images/projects/Mobile%20App%20UI.png',
    shortDescription: 'Complete mobile app interface design system',
  },
  {
    id: '5',
    title: 'Restaurant Website',
    slug: 'restaurant-website',
    category: 'web-development',
    image: '/images/projects/Restaurant%20Website.png',
    shortDescription: 'Full-stack restaurant booking website with backend',
  },
  {
    id: '6',
    title: 'Modern Brand Identity',
    slug: 'modern-brand-identity',
    category: 'social-media',
    image: '/images/projects/Modern%20Brand%20Identity.png',
    shortDescription: 'Complete brand identity system',
  },
  {
    id: '7',
    title: 'Social Campaign 2024',
    slug: 'social-campaign-2024',
    category: 'social-media',
    image: '/images/projects/Social%20Campaign.png',
    shortDescription: 'Engaging social media content',
  },
  {
    id: '8',
    title: 'Restaurant Menu Design',
    slug: 'restaurant-menu-design',
    category: 'menus',
    image: '/images/projects/Restaurant%20Menu.png',
    shortDescription: 'Premium menu design',
  },
  {
    id: '9',
    title: 'Packaging Design',
    slug: 'packaging-design',
    category: 'print-packaging',
    image: '/images/projects/Packaging%20Design.png',
    shortDescription: 'Sustainable packaging',
  },
  {
    id: '10',
    title: 'Presentation Deck',
    slug: 'presentation-deck',
    category: 'presentation',
    image: '/images/projects/Presentation.png',
    shortDescription: 'Corporate presentation',
  },
  {
    id: '11',
    title: 'Business Card Design',
    slug: 'business-card-design',
    category: 'business-cards',
    image: '/images/projects/Bussiness%20Card.png',
    shortDescription: 'Minimal business cards',
  },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProjects = PORTFOLIO.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
              Portfolio
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl">
              Explore my recent work across various design disciplines
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Filter and Grid */}
      <section className="py-12 sm:py-20">
        <Container>
          {/* Search and Filters */}
          <motion.div
            className="mb-8 sm:mb-12"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 mb-4 border border-border rounded-lg bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <FilterTabs
              tabs={PORTFOLIO_CATEGORIES}
              activeTab={activeCategory}
              onTabChange={setActiveCategory}
            />
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                layout
              >
                <ProjectCard {...project} />
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-text-muted">No projects found in this category</p>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
