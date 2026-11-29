'use client';

import { useEffect, useState } from 'react';
import { AppLink } from '@/components/ui/AppLink';
import type { OrbitalCardItem, OrbitalShowcaseProps } from '@/features/puck/types/puck.types';
import { buildCssVarsStyle, cn } from '@/lib/utils';

export function OrbitalShowcaseWidget({
  centerTopLabel,
  centerMainLabel,
  centerHref,
  mobileViewAllLabel,
  initialStartIndex,
  rotateIntervalMs,
  slots,
  items,
  styles,
}: OrbitalShowcaseProps) {
  const [startIndex, setStartIndex] = useState(initialStartIndex || 0);
  const [isPaused, setIsPaused] = useState(false);
  const { classes, vars } = styles;

  useEffect(() => {
    if (isPaused || items.length === 0) return;

    const interval = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % items.length);
    }, rotateIntervalMs || 3200);

    return () => {
      clearInterval(interval);
    };
  }, [isPaused, items.length, rotateIntervalMs]);

  const total = items.length;
  const visibleCards: OrbitalCardItem[] =
    total > 0 ? slots.map((_, offset) => items[(startIndex + offset) % total]) : [];

  const centerParts = centerMainLabel.split('\n');

  return (
    <div
      style={buildCssVarsStyle(vars)}
      className={cn(classes.wrapper)}
      onMouseEnter={() => {
        setIsPaused(true);
      }}
      onMouseLeave={() => {
        setIsPaused(false);
      }}
    >
      <div className={cn(classes.orbitalContainer)}>
        <div aria-hidden="true" className={cn(classes.outerRing)} />
        <div aria-hidden="true" className={cn(classes.innerRing)} />
        <div aria-hidden="true" className={cn(classes.haloRing)} />

        <AppLink href={centerHref} className={cn(classes.centerHub)}>
          <span className={cn(classes.centerHubTopLabel)}>{centerTopLabel}</span>
          <span className={cn(classes.centerHubMainLabel)}>
            {centerParts[0]}
            {centerParts[1] ? (
              <>
                <br />
                {centerParts[1]}
              </>
            ) : null}
          </span>
        </AppLink>

        {slots.map((slot, idx) => {
          if (idx >= visibleCards.length) return null;
          const card = visibleCards[idx];
          return (
            <div
              key={`slot-${String(idx)}`}
              className={cn(classes.orbitalSlotBase, slot.positionClass)}
            >
              <div
                className={cn(classes.orbitalFloatWrapper)}
                style={{
                  animationDelay: slot.floatDelay,
                  animationDuration: slot.floatDuration,
                }}
              >
                <AppLink href={card.href} className={cn(classes.orbitalCard)}>
                  <span className={cn(classes.orbitalCardNumber)}>{card.number}</span>
                  <span className={cn(classes.orbitalCardTitle)}>{card.label}</span>
                </AppLink>
              </div>
            </div>
          );
        })}
      </div>

      <div className={cn(classes.mobileContainer)}>
        <div className={cn(classes.mobileHeaderBar)}>
          <div>
            <span className={cn(classes.mobileHeaderTopLabel)}>{centerTopLabel}</span>
            <span className={cn(classes.mobileHeaderTitle)}>
              {centerMainLabel.replace('\n', ' ')}
            </span>
          </div>
          <AppLink href={centerHref} className={cn(classes.mobileHeaderLink)}>
            {mobileViewAllLabel}
          </AppLink>
        </div>

        <div className={cn(classes.mobileCardsGrid)}>
          {visibleCards.map((item, idx) => (
            <AppLink
              key={`mobile-slot-${String(idx)}`}
              href={item.href}
              style={{ animationDelay: `${String(idx * 0.4)}s` }}
              className={cn(classes.mobileCard)}
            >
              <span className={cn(classes.mobileCardNumber)}>{item.number}</span>
              <span className={cn(classes.mobileCardTitle)}>{item.label}</span>
            </AppLink>
          ))}
        </div>
      </div>
    </div>
  );
}
