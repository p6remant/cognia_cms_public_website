import type { PuckPageData } from '@/features/puck/cms/types';

export type CssVariablesMap = Record<string, string>;

export interface ThemeStyleTokens {
  vars: CssVariablesMap;
  customCss?: string;
  classes: {
    pageWrapper?: string;
    [key: string]: string | undefined;
  };
}

export type TemplatePuckData = PuckPageData;
