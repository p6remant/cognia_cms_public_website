import type { WebsiteMediaItem } from '../types';
export type OpenMediaPicker = (opts?: {
  onSelect?: (item: WebsiteMediaItem) => void;
  [key: string]: unknown;
}) => void;
export function useMediaPicker(): OpenMediaPicker {
  return () => {};
}
