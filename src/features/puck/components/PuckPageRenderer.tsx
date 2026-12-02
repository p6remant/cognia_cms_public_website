'use client';

import { Render } from '@puckeditor/core';
import { buildCssVarsStyle } from '@/components/ui';
import { puckConfig } from '@/features/puck/config/puck.config';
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

export function PuckPageRenderer({
  data,
  themeStyles,
  className,
  isPreview = false,
  websiteId,
  websiteDomain,
}: PuckPageRendererProps) {
  return (
    <div
      id={isPreview ? undefined : 'main-content'}
      style={buildCssVarsStyle(themeStyles?.vars)}
      className={cn(themeStyles?.classes.pageWrapper, className)}
    >
      {themeStyles?.customCss ? <style>{themeStyles.customCss}</style> : null}
      <Render
        config={puckConfig}
        data={data}
        metadata={{
          isPreview,
          ...(websiteId ? { websiteId } : {}),
          ...(websiteDomain ? { websiteDomain } : {}),
        }}
      />
    </div>
  );
}
