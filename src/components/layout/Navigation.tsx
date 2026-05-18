'use client';

import Link from 'next/link';
import { NAV_LINKS } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface NavigationProps {
  className?: string;
  mobile?: boolean;
}

export function Navigation({ className, mobile = false }: NavigationProps) {
  return (
    <nav className={cn('flex items-center gap-8', className)}>
      {NAV_LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            'relative text-sm font-medium transition-colors duration-200',
            'text-text-secondary hover:text-text-primary',
            'after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 after:bg-accent after:transition-all after:duration-300',
            'hover:after:w-full',
            mobile && 'block py-2'
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
