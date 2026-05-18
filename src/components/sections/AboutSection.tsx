'use client';

import { motion } from 'framer-motion';
import { Container } from '@/components/layout/Container';
import { DESIGN_PROCESS } from '@/lib/constants';
import Image from 'next/image';
import { useState } from 'react';

export function AboutSection() {
  const [hasImageError, setHasImageError] = useState(false);

  return (
    <section className="py-16 sm:py-24 bg-bg-secondary">
      <Container>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative h-96 sm:h-[500px] rounded-lg overflow-hidden"
          >
            <Image
              src={
                hasImageError
                  ? '/images/projects/modern-brand-identity.svg'
                  : '/images/about/profile.png.jpeg'
              }
              alt="Hanzla Ali"
              fill
              onError={() => setHasImageError(true)}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-text-primary mb-6">
              About Me
            </h2>

            <div className="space-y-4 mb-8">
              <p className="text-lg text-text-secondary leading-relaxed">
                I&apos;m a designer passionate about creating visual solutions
                that communicate clearly and resonate emotionally. With over 5
                years of experience, I&apos;ve worked with brands across diverse
                industries to bring their visions to life.
              </p>

              <p className="text-lg text-text-secondary leading-relaxed">
                My design philosophy centers on clarity, functionality, and
                storytelling. I believe great design is invisible it works so well
                that people don&apos;t notice it, they just feel the impact.
              </p>

              <div className="pt-4">
                <p className="text-sm text-text-muted uppercase tracking-wide mb-3">
                  Tools & Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Adobe Photoshop', 'Adobe Illustrator', 'Canva', 'Visual Studio Code', 'Figma'].map(
                    (tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-full bg-accent/10 text-accent text-sm"
                      >
                        {tool}
                      </span>
                    )
                  )}
                </div>
              </div>
            </div>

            {/* Design Process */}
            <div>
              <h3 className="text-xl font-semibold text-text-primary mb-6">
                My Design Process
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {DESIGN_PROCESS.map((item) => (
                  <div key={item.step} className="text-center">
                    <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-3">
                      <span className="font-bold text-accent">{item.step}</span>
                    </div>
                    <p className="text-sm font-semibold text-text-primary">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
