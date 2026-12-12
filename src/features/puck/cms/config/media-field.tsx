import type { TextField } from '@puckeditor/core';

export function createMediaUploadField<T = string>(_opts?: {
  value?: T;
  [key: string]: unknown;
}): T extends string ? TextField : TextField {
  return { type: 'text' };
}
