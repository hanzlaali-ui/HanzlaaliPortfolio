'use client';

import { Card } from './Card';
import Image from 'next/image';

interface TestimonialCardProps {
  name: string;
  role: string;
  company?: string;
  quote: string;
  image?: string;
}

export function TestimonialCard({
  name,
  role,
  company,
  quote,
  image,
}: TestimonialCardProps) {
  return (
    <Card>
      <p className="text-text-secondary italic mb-6 leading-relaxed">
        &quot;{quote}&quot;
      </p>
      <div className="flex items-center gap-4">
        {image && (
          <Image
            src={image}
            alt={name}
            width={48}
            height={48}
            className="rounded-full"
          />
        )}
        <div>
          <p className="font-semibold text-text-primary">{name}</p>
          <p className="text-sm text-text-muted">
            {role}
            {company && ` at ${company}`}
          </p>
        </div>
      </div>
    </Card>
  );
}
