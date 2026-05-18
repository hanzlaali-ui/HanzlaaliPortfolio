'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, hoverable = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        'rounded-lg bg-bg-secondary border border-border p-6',
        'transition-all duration-300',
        hoverable && 'hover:shadow-lg hover:border-accent/20',
        className
      )}
      {...props}
    />
  )
);

Card.displayName = 'Card';
