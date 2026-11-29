import templateAJson from '@/data/template-a.json';
import type { TemplateDocument } from '@/features/puck/types/puck.types';
import { apiFetch } from '@/lib/api-client';

const templateADocument = templateAJson as unknown as TemplateDocument;

const LOCAL_TEMPLATES: TemplateDocument[] = [templateADocument];

export function getTemplates(): TemplateDocument[] {
  return LOCAL_TEMPLATES;
}

export function getTemplateById(id: string): TemplateDocument | undefined {
  return LOCAL_TEMPLATES.find((template) => template.id === id);
}

export function getDefaultTemplate(): TemplateDocument {
  return templateADocument;
}

export async function fetchTemplates(): Promise<TemplateDocument[]> {
  const apiBaseUrl = process.env.NEXT_PUBLIC_CMS_API_URL;
  if (!apiBaseUrl) {
    return LOCAL_TEMPLATES;
  }

  try {
    return await apiFetch<TemplateDocument[]>(`${apiBaseUrl}/templates`);
  } catch {
    return LOCAL_TEMPLATES;
  }
}

export async function fetchTemplateById(id: string): Promise<TemplateDocument | undefined> {
  const apiBaseUrl = process.env.NEXT_PUBLIC_CMS_API_URL;
  if (!apiBaseUrl) {
    return getTemplateById(id);
  }

  try {
    return await apiFetch<TemplateDocument>(`${apiBaseUrl}/templates/${encodeURIComponent(id)}`);
  } catch {
    return getTemplateById(id);
  }
}
