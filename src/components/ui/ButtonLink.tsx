import type { CSSProperties, MouseEventHandler, ReactNode } from 'react';
import { AppLink } from '@/components/ui/AppLink';
import { cn } from '@/lib/utils';

export interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  arrow?: 'right' | 'up-right' | 'none';
  arrowClassName?: string;
  external?: boolean;
  ariaLabel?: string;
  style?: CSSProperties;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}

export function ButtonLink({
  href,
  children,
  arrow = 'none',
  arrowClassName,
  external,
  ariaLabel,
  style,
  className,
  onClick,
}: ButtonLinkProps) {
  return (
    <AppLink
      href={href}
      external={external}
      ariaLabel={ariaLabel}
      style={style}
      onClick={onClick}
      className={cn(className)}
    >
      <span>{children}</span>
      {arrow === 'right' ? (
        <span aria-hidden="true" className={cn(arrowClassName)}>
          →
        </span>
      ) : null}
      {arrow === 'up-right' ? (
        <span aria-hidden="true" className={cn(arrowClassName)}>
          ↗
        </span>
      ) : null}
    </AppLink>
  );
}
