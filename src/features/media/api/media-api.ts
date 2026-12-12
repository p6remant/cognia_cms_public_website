import type { WebsiteMediaItem } from '../types';
export function uploadMediaFile(_file: File): Promise<{ url: string; id: string }> {
  return Promise.resolve({ url: '', id: '' });
}
export function resolveMediaFileUrl(item?: WebsiteMediaItem | string): string {
  if (!item) return '';
  if (typeof item === 'string') return item;
  return item.file || item.url || '';
}
