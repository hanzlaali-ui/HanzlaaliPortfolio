'use client';

import { Container } from '@/components/layout/Container';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect, useState } from 'react';

const SKILLS = [
  { name: 'Adobe Photoshop', level: 95 },
  { name: 'Adobe Illustrator', level: 95 },
  { name: 'Canva', level: 95 },
  { name: 'Visual Studio Code', level: 95 },
  { name: 'Figma', level: 85 },
  { name: 'HTML5', level: 90 },
  { name: 'CSS3', level: 90 },
  { name: 'JavaScript', level: 95 },
  { name: 'React', level: 85 },
];

function AnimatedSkillBar({ skill, index }: { skill: typeof SKILLS[0]; index: number }) {
  const [ref, inView] = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });
  const [width, setWidth] = useState(0);

  useEffect(() => {
    if (inView) {
      setTimeout(() => {
        setWidth(skill.level);
      }, index * 100);
    }
  }, [inView, skill.level, index]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex items-center gap-4"
    >
      <div className="flex-1">
        <div className="flex justify-between mb-1">
          <span className="font-medium text-text-primary">{skill.name}</span>
          <span className="text-sm text-text-secondary">{skill.level}%</span>
        </div>
        <div className="w-full bg-border rounded-full h-2 overflow-hidden">
          <motion.div
            className="bg-accent h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${width}%` }}
            transition={{ duration: 1, ease: 'easeOut', delay: index * 0.1 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  return (
    <section className="py-16 sm:py-24 bg-bg-secondary">
      <Container>
        <div className="mb-12 sm:mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-text-primary mb-4">
            Skills & Tools
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl">
            My core design and development skills visualized
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILLS.map((skill, index) => (
            <AnimatedSkillBar key={skill.name} skill={skill} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
