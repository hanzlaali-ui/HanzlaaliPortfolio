'use client';

import { Card } from './Card';

interface ServiceCardProps {
  title: string;
  description: string;
  icon?: React.ReactNode;
}

export function ServiceCard({ title, description, icon }: ServiceCardProps) {
  return (
    <Card hoverable>
      {icon && <div className="mb-4 text-accent">{icon}</div>}
      <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
      <p className="text-text-secondary text-sm leading-relaxed">
        {description}
      </p>
    </Card>
  );
}
