import type { TemplatePuckData } from '@/features/puck/types/puck.types';
import { apiFetch } from '@/lib/api-client';

const WEBSITE_ENDPOINT = 'api/v1.1/public_user/website/website/';

interface PublicWebsiteResponse {
  data?: {
    id?: unknown;
    content?: unknown;
  };
}

export interface PublicWebsiteRecord {
  content: TemplatePuckData;
  websiteId?: string;
  domain: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isPuckData(value: unknown): value is TemplatePuckData {
  if (!isRecord(value) || !isRecord(value.root)) {
    return false;
  }

  return Array.isArray(value.content) && isRecord(value.zones);
}

export async function fetchWebsiteRecordByDomain(domain: string): Promise<PublicWebsiteRecord> {
  const apiBaseUrl = process.env.API_BASE_URL;

  if (!apiBaseUrl) {
    throw new Error('API_BASE_URL must be configured to load the public website.');
  }

  const endpoint = new URL(WEBSITE_ENDPOINT, apiBaseUrl);
  const response = await apiFetch<PublicWebsiteResponse>(endpoint.toString(), {
    cache: 'no-store',
    headers: {
      'X-Website-Domain': domain,
    },
  });

  if (!isPuckData(response.data?.content)) {
    throw new Error('The CMS response does not contain valid Puck page data.');
  }

  const websiteId =
    typeof response.data.id === 'string' && response.data.id.trim().length > 0
      ? response.data.id.trim()
      : undefined;

  return {
    content: response.data.content,
    domain,
    ...(websiteId ? { websiteId } : {}),
  };
}

export async function fetchWebsiteByDomain(domain: string): Promise<TemplatePuckData> {
  const record = await fetchWebsiteRecordByDomain(domain);
  return record.content;
}
