'use client';

import { Container } from '@/components/layout/Container';
import { motion } from 'framer-motion';

export default function AboutPage() {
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
              About Me
            </h1>
            <p className="text-xl text-text-secondary max-w-2xl">
              Passionate graphic designer committed to creating meaningful visual solutions
            </p>
          </motion.div>
        </Container>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-20">
        <Container className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                My Story
              </h2>
              <p className="text-lg text-text-secondary leading-relaxed mb-4">
                I&apos;ve been designing for over 5 years, working with brands across diverse
                industries. My journey started with a passion for visual communication and
                has evolved into a deep commitment to solving complex design problems.
              </p>
              <p className="text-lg text-text-secondary leading-relaxed">
                Every project teaches me something new. I believe in the power of design to
                communicate clearly, evoke emotions, and drive real business results.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Design Philosophy
              </h2>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Clarity Over Complexity
                  </h3>
                  <p className="text-text-secondary">
                    Great design communicates instantly. I focus on stripping away the
                    unnecessary to reveal what truly matters.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    Function Drives Form
                  </h3>
                  <p className="text-text-secondary">
                    Beautiful design must serve a purpose. Every element has a reason
                    to exist.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    User-Centric Approach
                  </h3>
                  <p className="text-text-secondary">
                    I design for people, not for awards. Understanding your audience
                    is where great design starts.
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-text-primary mb-4">
                Tools & Technology
              </h2>
              <p className="text-text-secondary mb-4">
                I work with industry-leading tools to bring your vision to life:
              </p>
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  'Adobe Photoshop',
                  'Adobe Illustrator',
                  'Canva',
                  'Visual Studio Code',
                  'Figma',
                ].map((tool) => (
                  <div
                    key={tool}
                    className="px-4 py-2 rounded-lg bg-bg-secondary border border-border"
                  >
                    {tool}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
}
