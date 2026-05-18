'use client';

import React from 'react';
import { cn } from '@/lib/utils';

interface FilterTabsProps {
  tabs: Array<{ id: string; label: string }>;
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export function FilterTabs({ tabs, activeTab, onTabChange }: FilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-2 sm:gap-3">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={cn(
            'px-4 py-2 rounded-full text-sm font-medium transition-all duration-200',
            activeTab === tab.id
              ? 'bg-accent text-accent-text'
              : 'bg-bg-hover text-text-secondary hover:text-text-primary border border-border'
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}
