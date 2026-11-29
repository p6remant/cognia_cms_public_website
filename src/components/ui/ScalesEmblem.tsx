import { cn } from '@/lib/utils';

export interface ScalesEmblemProps {
  wrapperClassName?: string;
  iconClassName?: string;
}

export function ScalesEmblem({ wrapperClassName, iconClassName }: ScalesEmblemProps) {
  return (
    <span aria-hidden="true" className={cn(wrapperClassName)}>
      <svg
        viewBox="0 0 28 28"
        fill="none"
        className={cn(iconClassName)}
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <circle cx="14" cy="14" r="12" strokeOpacity="0.25" strokeWidth="0.9" />
        <line x1="14" y1="6" x2="14" y2="21" />
        <line x1="10" y1="21" x2="18" y2="21" />
        <line x1="7.5" y1="10" x2="20.5" y2="10" />
        <path d="M7.5 10L5.5 15.5H9.5L7.5 10Z" />
        <path d="M20.5 10L18.5 15.5H22.5L20.5 10Z" />
      </svg>
    </span>
  );
}
