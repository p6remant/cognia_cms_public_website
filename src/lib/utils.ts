import type { CSSProperties } from 'react';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function buildCssVarsStyle(vars?: Record<string, string>): CSSProperties | undefined {
  if (!vars) return undefined;
  return vars;
}
