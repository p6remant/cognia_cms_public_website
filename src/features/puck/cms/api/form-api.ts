import { apiFetch } from '@/lib/api-client';
import { validateEmail } from '../utils/form-utils';

const API_BASE_URL = (
  process.env.NEXT_PUBLIC_CMS_API_URL ?? 'https://legalfirm.pythonanywhere.com'
).replace(/\/+$/, '');

const PUBLIC_FORM_ENDPOINTS = {
  CONTACT: '/api/v1.1/public_user/contact-us/',
  SUBSCRIBE: '/api/v1.1/public/forms/subscribe/',
} as const;

export interface ContactFormSubmitPayload {
  email: string;
  name?: string;
  message?: string;
}

export interface SubscribeFormSubmitPayload {
  email: string;
}

export interface FormSubmissionResult {
  success: boolean;
  message?: string;
  data?: unknown;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function normalizeRequiredEmail(email: string): string {
  if (!validateEmail(email)) {
    throw new Error('A valid email address is required.');
  }
  return email.trim();
}

function extractResponseMessage(record: Record<string, unknown>): string | undefined {
  if (typeof record.message === 'string' && record.message.trim().length > 0) {
    return record.message.trim();
  }
  if (typeof record.detail === 'string' && record.detail.trim().length > 0) {
    return record.detail.trim();
  }
  return undefined;
}

function normalizeFormSubmissionResponse(response: unknown): FormSubmissionResult {
  if (!isRecord(response)) {
    return {
      success: true,
      data: response,
    };
  }

  const success = typeof response.success === 'boolean' ? response.success : true;
  const message = extractResponseMessage(response);
  const data = 'data' in response ? response.data : response;

  return {
    success,
    ...(message !== undefined ? { message } : {}),
    data,
  };
}

async function postPublicForm(
  endpoint: string,
  websiteId: string,
  payload: Record<string, unknown>,
  websiteDomain?: string
): Promise<FormSubmissionResult> {
  const trimmedWebsiteId = typeof websiteId === 'string' ? websiteId.trim() : '';
  const trimmedWebsiteDomain = typeof websiteDomain === 'string' ? websiteDomain.trim() : '';
  if (!trimmedWebsiteId && !trimmedWebsiteDomain) {
    throw new Error('Website ID or website domain is required to submit this form.');
  }

  const headers: Record<string, string> = {};
  if (trimmedWebsiteId) {
    headers['X-Website'] = trimmedWebsiteId;
  }
  if (trimmedWebsiteDomain) {
    headers['X-Website-Domain'] = trimmedWebsiteDomain;
  }

  const response = await apiFetch<unknown>(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
  });

  return normalizeFormSubmissionResponse(response);
}

export async function submitContactForm(
  websiteId: string,
  payload: ContactFormSubmitPayload,
  websiteDomain?: string
): Promise<FormSubmissionResult> {
  const email = normalizeRequiredEmail(payload.email);
  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const message = typeof payload.message === 'string' ? payload.message.trim() : '';

  return postPublicForm(
    PUBLIC_FORM_ENDPOINTS.CONTACT,
    websiteId,
    {
      data: {
        name,
        email,
        message,
      },
    },
    websiteDomain
  );
}

export async function submitSubscribeForm(
  websiteId: string,
  payload: SubscribeFormSubmitPayload,
  websiteDomain?: string
): Promise<FormSubmissionResult> {
  const email = normalizeRequiredEmail(payload.email);

  return postPublicForm(
    PUBLIC_FORM_ENDPOINTS.SUBSCRIBE,
    websiteId,
    {
      email,
    },
    websiteDomain
  );
}
