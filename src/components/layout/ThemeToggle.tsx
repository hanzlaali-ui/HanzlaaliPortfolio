'use client';

import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';
import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={cn(
        'relative inline-flex items-center justify-center',
        'h-10 w-10 rounded-lg',
        'transition-colors duration-200',
        'bg-gray-100 dark:bg-gray-800',
        'hover:bg-gray-200 dark:hover:bg-gray-700',
        'focus-visible:outline-2 focus-visible:outline-offset-2',
        'focus-visible:outline-blue-500'
      )}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {theme === 'light' ? (
        <Sun className="h-5 w-5 text-gray-700" />
      ) : (
        <Moon className="h-5 w-5 text-gray-200" />
      )}
    </button>
  );
}
