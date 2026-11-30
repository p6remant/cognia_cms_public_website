import { cache } from 'react';
import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';
import { PuckPageRenderer } from '@/features/puck/components/PuckPageRenderer';
import { ApiError } from '@/lib/api-client';
import { fetchWebsiteByDomain } from '@/lib/website-service';

const getWebsite = cache(async () => {
  const requestHeaders = await headers();
  const forwardedHost = requestHeaders.get('x-forwarded-host');
  const host = (forwardedHost ?? requestHeaders.get('host'))?.split(',')[0].trim();

  if (!host) {
    throw new Error('Unable to determine the website domain from the request headers.');
  }

  let domain: string;
  try {
    domain = new URL(`http://${host}`).hostname;
  } catch {
    throw new Error('The website domain in the request headers is invalid.');
  }

  try {
    return await fetchWebsiteByDomain(domain);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }
});

export async function generateMetadata(): Promise<Metadata> {
  const website = await getWebsite();

  return {
    title: website.root.props?.title || 'Website',
    description: website.root.props?.description || undefined,
  };
}

export default async function HomePage() {
  const website = await getWebsite();

  return <PuckPageRenderer data={website} />;
}
