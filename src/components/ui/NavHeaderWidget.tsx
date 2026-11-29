'use client';

import { useEffect, useState } from 'react';
import { AppLink } from '@/components/ui/AppLink';
import { ButtonLink } from '@/components/ui/ButtonLink';
import { ScalesEmblem } from '@/components/ui/ScalesEmblem';
import type { NavHeaderProps } from '@/features/puck/types/puck.types';
import { buildCssVarsStyle, cn } from '@/lib/utils';

export function NavHeaderWidget({
  brandTitle,
  brandSubtitle,
  brandSecondarySubtitle,
  brandHref,
  brandAriaLabel,
  links,
  trackedSectionIds,
  ctaLabel,
  ctaHref,
  mobileCtaLabel,
  mobileFooterLine1,
  mobileFooterLine2,
  styles,
}: NavHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const { classes, vars } = styles;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 400) {
        setActiveSection('');
        return;
      }

      const probeY = window.scrollY + 180;
      let currentActive = '';

      for (const id of trackedSectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const bottom = top + el.offsetHeight;
        if (probeY >= top && probeY < bottom) {
          currentActive = `#${id}`;
          break;
        }
      }

      setActiveSection(currentActive);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [trackedSectionIds]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header style={buildCssVarsStyle(vars)} className={cn(classes.header)}>
      <div className={cn(classes.container)}>
        <div className={cn(classes.bar)}>
          <AppLink href={brandHref} className={cn(classes.brandLink)} ariaLabel={brandAriaLabel}>
            <ScalesEmblem wrapperClassName={classes.emblem} iconClassName={classes.emblemIcon} />

            <div className={cn(classes.brandTextCol)}>
              <span className={cn(classes.brandTitle)}>{brandTitle}</span>
              <span className={cn(classes.brandSubtitle)}>{brandSubtitle}</span>
              {brandSecondarySubtitle ? (
                <span className={cn(classes.brandSecondarySubtitle)}>{brandSecondarySubtitle}</span>
              ) : null}
            </div>
          </AppLink>

          <nav aria-label="Primary section navigation" className={cn(classes.desktopNav)}>
            {links.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <AppLink
                  key={item.id}
                  href={item.href}
                  className={cn(
                    classes.navLinkBase,
                    isActive ? classes.navLinkActive : classes.navLinkInactive
                  )}
                >
                  {item.label}
                </AppLink>
              );
            })}
          </nav>

          <div className={cn(classes.desktopActionWrapper)}>
            <ButtonLink href={ctaHref} className={cn(classes.desktopCtaButton)}>
              {ctaLabel}
            </ButtonLink>
          </div>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((prev) => !prev);
            }}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-menu"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={cn(classes.mobileToggleBtn)}
          >
            <span>{mobileMenuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>
      </div>

      {mobileMenuOpen ? (
        <nav
          id="mobile-navigation-menu"
          aria-label="Mobile section navigation"
          className={cn(classes.mobileDrawer)}
        >
          <ul className={cn(classes.mobileNavList)}>
            {links.map((item, idx) => (
              <li key={item.id}>
                <AppLink
                  href={item.href}
                  onClick={() => {
                    setMobileMenuOpen(false);
                  }}
                  className={cn(classes.mobileNavLink)}
                >
                  <span>{item.label}</span>
                  <span className={cn(classes.mobileNavIndex)}>0{idx + 1}</span>
                </AppLink>
              </li>
            ))}
          </ul>
          <div className={cn(classes.mobileDrawerFooter)}>
            <div className={cn(classes.mobileAddressBox)}>
              <p>{mobileFooterLine1}</p>
              <p className={cn(classes.mobileAddressSecondary)}>{mobileFooterLine2}</p>
            </div>
            <ButtonLink
              href={ctaHref}
              onClick={() => {
                setMobileMenuOpen(false);
              }}
              className={cn(classes.mobileCtaButton)}
            >
              {mobileCtaLabel}
            </ButtonLink>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
