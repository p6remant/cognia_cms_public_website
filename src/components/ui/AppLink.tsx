import type { CSSProperties, MouseEventHandler, ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export interface AppLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  external?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export function AppLink({
  href,
  children,
  className,
  style,
  ariaLabel,
  external,
  onClick,
}: AppLinkProps) {
  const isExternal = external ?? (href.startsWith('http://') || href.startsWith('https://'));

  return (
    <Link
      href={href}
      style={style}
      aria-label={ariaLabel}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      onClick={onClick}
      className={cn(className)}
    >
      {children}
    </Link>
  );
}
