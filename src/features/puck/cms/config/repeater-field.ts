import { createElement } from 'react';
import type { CustomField } from '@puckeditor/core';

export function createRepeaterField<T = Record<string, unknown>>(_opts?: {
  getSummary?: (item: T) => string;
  getItemSummary?: (item: T) => string;
  [key: string]: unknown;
}): CustomField<T[]> {
  return { type: 'custom', render: () => createElement('span') };
}
