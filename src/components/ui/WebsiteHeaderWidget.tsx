import { AppLink } from '@/components/ui/AppLink';
import type { WebsiteHeaderProps } from '@/features/puck/types/puck.types';
import { cn } from '@/lib/utils';

function getNavigationHref(label: string, href?: string) {
  if (href) {
    return href;
  }

  const anchor = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
  return `#${anchor}`;
}

export function WebsiteHeaderWidget({
  brandName,
  logoUrl,
  navItems,
  ctaLabel,
  showCta = false,
  sticky = false,
  theme = 'light',
  layout,
}: WebsiteHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <header
      style={{ padding: layout?.padding }}
      className={cn(
        'w-full border-b',
        isDark
          ? 'border-white/15 bg-gray-950 text-white'
          : 'border-gray-200 bg-white text-gray-950',
        sticky && 'sticky top-0 z-50'
      )}
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5">
        <AppLink href="/" className="flex items-center gap-3 font-semibold">
          {logoUrl ? (
            <span
              role="img"
              aria-label={`${brandName} logo`}
              style={{ backgroundImage: `url("${logoUrl}")` }}
              className="h-10 w-10 shrink-0 bg-contain bg-center bg-no-repeat"
            />
          ) : null}
          <span>{brandName}</span>
        </AppLink>

        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            {navItems.map((item) => (
              <li key={`${item.label}-${item.href ?? ''}`}>
                <AppLink
                  href={getNavigationHref(item.label, item.href)}
                  className="transition-opacity hover:opacity-70"
                >
                  {item.label}
                </AppLink>
              </li>
            ))}
          </ul>
        </nav>

        {showCta && ctaLabel ? (
          <AppLink
            href="#contact"
            className={cn(
              'rounded px-5 py-3 text-sm font-medium',
              isDark ? 'bg-white text-gray-950' : 'bg-gray-950 text-white'
            )}
          >
            {ctaLabel}
          </AppLink>
        ) : null}
      </div>
    </header>
  );
}
