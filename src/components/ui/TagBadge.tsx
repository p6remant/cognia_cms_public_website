import type { CSSProperties, ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface TagBadgeProps {
  children: ReactNode;
  style?: CSSProperties;
  className?: string;
}

export function TagBadge({ children, style, className }: TagBadgeProps) {
  return (
    <span style={style} className={cn(className)}>
      {children}
    </span>
  );
}
