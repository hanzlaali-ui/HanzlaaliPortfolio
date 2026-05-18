'use client';

import { useState } from 'react';
import { notFound, useParams } from 'next/navigation';
import { Container } from '@/components/layout/Container';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';

// Mock portfolio projects data
const PORTFOLIO_PROJECTS: Record<string, any> = {
  'ecommerce-redesign': {
    id: '1',
    title: 'E-Commerce Platform Redesign',
    category: 'Web Design',
    date: '2024',
    client: 'Jackie Smith',
    image: '/images/projects/Ecommerce.png',
    challenge:
      'The client had an outdated e-commerce Shoe store with poor user experience. Sales were declining due to high cart abandonment rates and confusing navigation.',
    solution:
      'Redesigned the entire user interface with a modern, clean approach. Implemented improved product discovery, streamlined checkout process, and better mobile responsiveness. Focus on conversion optimization through data-driven design decisions.',
    results: ['40% increase in conversion rate', '35% reduction in cart abandonment', '95% mobile usability score'],
    technologies: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Wireframing', 'A/B Testing'],
    link: '#',
  },
  'saas-dashboard': {
    id: '2',
    title: 'SaaS Dashboard',
    category: 'UI/UX Design',
    date: '2025',
    client: 'Sonia Johnson',
    image: '/images/projects/Saas%20Dashboard.png',
    challenge:
      'Sonia needed a new dashboard to handle complex data visualization and user analytics. Previous design was cluttered and hard to navigate.',
    solution:
      'Created an intuitive dashboard with modular widgets, customizable layouts, and real-time data visualization. Implemented dark mode support and accessibility best practices.',
    results: ['50% faster user onboarding', '85% user satisfaction', 'Award-winning design'],
    technologies: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Accessibility', 'Design Systems'],
    link: '#',
  },
  'agency-portfolio': {
    id: '3',
    title: 'Agency Portfolio Website',
    category: 'Web Development',
    date: '2023',
    client: 'Sam Jockrey',
    image: '/images/projects/Agency%20Portfolio.png',
    challenge:
      'The agency needed a modern portfolio website to showcase their work and attract high-quality clients. Site needed fast performance and excellent SEO.',
    solution:
      'Built a full-stack portfolio website using Next.js and React with optimized images, dynamic project loading, and blog functionality. Implemented SEO best practices and performance optimizations.',
    results: ['2.5s page load time', '98/100 Lighthouse score', '200% increase in inquiries'],
    technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    link: '#',
  },
  'mobile-app-ui': {
    id: '4',
    title: 'Mobile App UI Design',
    category: 'UI/UX Design',
    date: '2024',
    client: 'Wash Fitness App',
    image: '/images/projects/Mobile%20App%20UI.png',
    challenge:
      'Wash Fitness needed a complete UI overhaul for their fitness tracking app. Users complained about unclear navigation and confusing features.',
    solution:
      'Redesigned the entire app interface with clearer information hierarchy, improved gesture navigation, and motivational design elements. Created comprehensive design system for consistency.',
    results: ['4.8 star app rating', '25% increase in daily active users', 'Featured in App Store'],
    technologies: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Design Systems', 'User Testing'],
    link: '#',
  },
  'restaurant-website': {
    id: '5',
    title: 'Restaurant Website',
    category: 'Web Development',
    date: '2024',
    client: 'Flavors Fine Dining',
    image: '/images/projects/Restaurant%20Website.png',
    challenge:
      'Restaurant needed an online presence with reservation booking, online menu, and payment integration.',
    solution:
      'Developed a full-stack restaurant website with integrated booking system, online menu, payment processing, and admin dashboard for managing reservations and menu items.',
    results: ['500+ online reservations monthly', '4.9 star Google rating', '30% dine-in increase'],
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind CSS'],
    link: '#',
  },
  'modern-brand-identity': {
    id: '6',
    title: 'Modern Brand Identity',
    category: 'Branding',
    date: '2025',
    client: 'Micheal',
    image: '/images/projects/Modern%20Brand%20Identity.png',
    challenge:
      'Micheal needed a complete brand identity from scratch. Required logo, Business Card, Wall Art, and brand guidelines.',
    solution:
      'Created a modern, brand identity including logo design, comprehensive color with brand guidelines and brand book. Ensured consistency across all touchpoints.',
    results: ['Cohesive brand presence', 'Professional market positioning', 'Strong brand recognition'],
    technologies: ['Adobe Illustrator', 'Brand Strategy', 'Logo Design', 'Brand Guidelines'],
    link: '#',
  },
  'social-campaign-2024': {
    id: '7',
    title: 'Social Campaign 2024',
    category: 'Social Media',
    date: '2024',
    client: 'Shakesom and Sons',
    image: '/images/projects/Social%20Campaign.png',
    challenge:
      'Brand needed engaging social media content for a product launch campaign across Instagram, TikTok, and LinkedIn.',
    solution:
      'Created 50+ unique pieces of content optimized for each platform. Included videos, carousels, infographics, and interactive content designed to drive engagement.',
    results: ['2M+ impressions', '85K+ engagements', '15K+ new followers'],
    technologies: ['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Social Analytics'],
    link: '#',
  },
  'restaurant-menu-design': {
    id: '8',
    title: 'Restaurant Menu Design',
    category: 'Menus',
    date: '2023',
    client: 'Fine Dining Restaurant',
    image: '/images/projects/Restaurant%20Menu.png',
    challenge:
      'Fine dining restaurant needed an elegant menu that reflected their premium positioning and cuisine style.',
    solution:
      'Designed a sophisticated menu layout with premium paper stock, elegant typography, and complementary photography. Created separate menus for different seasons.',
    results: ['Enhanced dining experience', 'Premium brand perception', 'Increased wine sales by 20%'],
    technologies: ['Adobe InDesign', 'Typography', 'Print Design', 'Photography'],
    link: '#',
  },
  'packaging-design': {
    id: '9',
    title: 'Packaging Design',
    category: 'Print & Packaging',
    date: '2023',
    client: 'Sustainable Goods Co.',
    image: '/images/projects/Packaging%20Design.png',
    challenge:
      'Company needed eco-friendly packaging design that stood out on retail shelves while maintaining sustainability focus.',
    solution:
      'Created sustainable packaging design using recycled materials with bold, colorful branding. Designed multiple product SKUs with cohesive design system.',
    results: ['Carbon-neutral production', '40% retail sales increase', 'Industry recognition awards'],
    technologies: ['Adobe Illustrator', 'Packaging Design', 'Sustainability', 'Brand Consistency'],
    link: '#',
  },
  'presentation-deck': {
    id: '10',
    title: 'Presentation Deck',
    category: 'Presentation',
    date: '2023',
    client: 'Corporate Enterprise',
    image: '/images/projects/Presentation.png',
    challenge:
      'Enterprise needed compelling presentation for investor pitch with complex financial and product information.',
    solution:
      'Designed comprehensive 40-slide presentation with data visualization, brand consistency, and story-driven narrative flow.',
    results: ['Successful $5M funding round', 'Clear data communication', 'Professional investor impression'],
    technologies: ['Adobe Illustrator', 'Data Visualization', 'PowerPoint Design', 'Storytelling'],
    link: '#',
  },
  'business-card-design': {
    id: '11',
    title: 'Business Card Design',
    category: 'Business Cards',
    date: '2023',
    client: 'Executive Professionals',
    image: '/images/projects/Business%20Card.png',
    challenge:
      'Executive needed professional business cards that reflected their personal brand and made a memorable impression.',
    solution:
      'Designed minimal, elegant business cards with premium finishes including foil stamping and special die-cut.',
    results: ['Strong first impressions', 'Premium perception', 'Client appreciation'],
    technologies: ['Adobe Illustrator', 'Print Design', 'Visual Branding'],
    link: '#',
  },
};

export default function ProjectPage() {
  const [hasImageError, setHasImageError] = useState(false);
  const { slug } = useParams<{ slug: string }>();
  const project = PORTFOLIO_PROJECTS[slug];

  if (!project) {
    return notFound();
  }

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
            <Link href="/portfolio" className="inline-flex items-center text-accent hover:text-accent/80 mb-4 transition-colors">
              <span className="mr-2">←</span> Back to Portfolio
            </Link>
            <h1 className="text-5xl sm:text-6xl font-bold text-text-primary mb-4">{project.title}</h1>
            <p className="text-xl text-text-secondary max-w-2xl">{project.category}</p>
          </motion.div>
        </Container>
      </section>

      {/* Project Image */}
      <section className="py-12 sm:py-20 border-b border-border">
        <Container>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="relative aspect-video rounded-lg overflow-hidden bg-card"
          >
            <Image
              src={hasImageError ? '/images/projects/modern-brand-identity.svg' : project.image}
              alt=""
              fill
              unoptimized
              aria-hidden="true"
              className="object-cover blur-xl scale-110 opacity-40"
            />
            <Image
              src={hasImageError ? '/images/projects/modern-brand-identity.svg' : project.image}
              alt={project.title}
              fill
              unoptimized
              onError={() => setHasImageError(true)}
              className="object-contain"
            />
          </motion.div>
        </Container>
      </section>

      {/* Project Details */}
      <section className="py-12 sm:py-20">
        <Container>
          <div className="grid md:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="md:col-span-2">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h2 className="text-3xl font-bold text-text-primary mb-6">Challenge</h2>
                <p className="text-text-secondary text-lg leading-relaxed mb-12">{project.challenge}</p>

                <h2 className="text-3xl font-bold text-text-primary mb-6">Solution</h2>
                <p className="text-text-secondary text-lg leading-relaxed mb-12">{project.solution}</p>

                <h2 className="text-3xl font-bold text-text-primary mb-6">Results</h2>
                <ul className="space-y-3 mb-12">
                  {project.results.map((result: string, index: number) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-start"
                    >
                      <span className="text-accent mr-3 text-xl">✓</span>
                      <span className="text-text-secondary text-lg">{result}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="bg-card rounded-lg p-6 sticky top-20 space-y-6">
                <div>
                  <p className="text-text-muted text-sm font-semibold mb-2">CLIENT</p>
                  <p className="text-text-primary text-lg">{project.client}</p>
                </div>
                <div>
                  <p className="text-text-muted text-sm font-semibold mb-2">YEAR</p>
                  <p className="text-text-primary text-lg">{project.date}</p>
                </div>
                <div>
                  <p className="text-text-muted text-sm font-semibold mb-2">CATEGORY</p>
                  <p className="text-text-primary text-lg">{project.category}</p>
                </div>
                <div>
                  <p className="text-text-muted text-sm font-semibold mb-3">TECHNOLOGIES</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech: string, index: number) => (
                      <span key={index} className="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                {project.link !== '#' && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-block w-full bg-accent hover:bg-accent/90 text-white font-semibold py-2 px-4 rounded-lg text-center transition-colors">
                    View Project →
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Next Project */}
      <section className="py-12 sm:py-20 border-t border-border">
        <Container>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center"
          >
            <p className="text-text-secondary mb-4">Ready to see more?</p>
            <Link href="/portfolio" className="inline-block bg-accent hover:bg-accent/90 text-white font-semibold py-3 px-8 rounded-lg transition-colors">
              Explore All Projects
            </Link>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
