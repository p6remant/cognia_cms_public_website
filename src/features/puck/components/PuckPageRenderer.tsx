'use client';

import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { Render, type Config } from '@puckeditor/core';
import { puckConfig } from '@/features/puck/config/puck.config';
import { migrateLegacyColumnsData } from '@/features/puck/cms/utils/columns-utils';
import { migrateLegacyFaqData } from '@/features/puck/cms/utils/faq-utils';
import { migrateLegacyHeroSliderData } from '@/features/puck/cms/utils/hero-slider-utils';
import type { TemplatePuckData, ThemeStyleTokens } from '@/features/puck/types/puck.types';
import { cn } from '@/lib/utils';

export interface PuckPageRendererProps {
  data: TemplatePuckData;
  themeStyles?: ThemeStyleTokens;
  className?: string;
  isPreview?: boolean;
  websiteId?: string;
  websiteDomain?: string;
}

function buildCssVarsStyle(vars?: Record<string, string>): CSSProperties | undefined {
  if (!vars) return undefined;
  return vars;
}

export function PuckPageRenderer({
  data,
  themeStyles,
  className,
  isPreview = false,
  websiteId,
  websiteDomain,
}: PuckPageRendererProps) {
  // Published pages created before the row-major Columns model still carry
  // `col1…col5`; migrate them once so their content keeps rendering.
  // Flat Design-tab HeroSlider nodes become Section + Carousel trees; legacy
  // FaqList nodes become Accordion trees.
  const resolvedData = useMemo(
    () => migrateLegacyHeroSliderData(migrateLegacyFaqData(migrateLegacyColumnsData(data))),
    [data]
  );

  return (
    <div
      id={isPreview ? undefined : 'main-content'}
      style={buildCssVarsStyle(themeStyles?.vars)}
      className={cn(themeStyles?.classes.pageWrapper, className)}
    >
      {themeStyles?.customCss ? <style>{themeStyles.customCss}</style> : null}
      <Render
        config={puckConfig as unknown as Config}
        data={resolvedData}
        metadata={{
          isPreview,
          ...(websiteId ? { websiteId } : {}),
          ...(websiteDomain ? { websiteDomain } : {}),
        }}
      />
    </div>
  );
}
