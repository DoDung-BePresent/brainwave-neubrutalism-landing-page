import { cn } from '@/lib/tailwind';
import type { HTMLAttributes } from 'react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {}

export const Badge = ({ children, className }: BadgeProps) => {
  return (
    <span
      className={cn(
        'bg-primary/30 inline-block w-fit border-2 px-1.5 py-0.5 text-sm uppercase',
        className,
      )}
    >
      {children}
    </span>
  );
};
