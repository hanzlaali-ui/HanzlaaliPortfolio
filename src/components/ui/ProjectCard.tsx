'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Badge } from './Badge';
import { cn } from '@/lib/utils';

interface ProjectCardProps {
  title: string;
  slug: string;
  image: string;
  category: string;
  shortDescription?: string;
}

export function ProjectCard({
  title,
  slug,
  image,
  category,
  shortDescription,
}: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [hasImageError, setHasImageError] = useState(false);
  const fallbackImage = '/images/projects/modern-brand-identity.svg';
  const safeImageSrc = hasImageError ? fallbackImage : image;

  return (
    <Link href={`/portfolio/${slug}`}>
      <div
        className="group relative overflow-hidden rounded-lg bg-bg-secondary border border-border transition-all duration-300 hover:border-accent/30 hover:shadow-lg h-80 sm:h-96 cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Single optimized image layer for better performance */}
        <Image
          src={safeImageSrc}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onError={() => setHasImageError(true)}
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Overlay */}
        <div
          className={cn(
            'absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/20',
            'opacity-0 transition-opacity duration-300',
            isHovered && 'opacity-100'
          )}
        />

        {/* Content */}
        <div
          className={cn(
            'absolute inset-0 flex flex-col justify-end p-6',
            'translate-y-4 opacity-0 transition-all duration-300',
            isHovered && 'translate-y-0 opacity-100'
          )}
        >
          <Badge variant="accent" className="w-fit mb-3">
            {category}
          </Badge>
          <h3 className="text-white font-semibold text-lg mb-1">{title}</h3>
          {shortDescription && (
            <p className="text-white/80 text-sm line-clamp-2">
              {shortDescription}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
