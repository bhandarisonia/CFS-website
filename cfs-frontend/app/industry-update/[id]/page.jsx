import IndustryUpdateDetails from '@/page/IndustryUpdate/IndustryUpdateDetails';
import React from 'react';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/Common/JsonLd';
import { stripHtml } from '@/utils/UseFuncation';
import {
  DEFAULT_OG_IMAGE,
  OFFICIAL_LOGO_URL,
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbSchema,
  buildMetadata,
  toAbsoluteUrl,
} from '@/utils/seo';

async function getIndustryUpdateById(id) {
  try {
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL ||
      'https://cfs-backend-4a33.onrender.com/api';
    const res = await fetch(`${apiBase}/industry-updates`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    if (!data?.success || !Array.isArray(data.data)) return null;
    return data.data.find((item) => item._id === id) || null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const update = await getIndustryUpdateById(id);

  if (update) {
    const stripped = stripHtml(update.description || '').trim();
    const cleanDesc =
      stripped.length > 155
        ? `${stripped.slice(0, 152)}...`
        : stripped || 'Read industry updates from Crossover Fintech Support Pvt. Ltd.';

    return buildMetadata({
      title: update.title,
      description: cleanDesc,
      path: `/industry-update/${id}`,
      image: update.image || DEFAULT_OG_IMAGE,
      ogType: 'article',
    });
  }

  return buildMetadata({
    title: 'Industry Update Not Found',
    description: 'The requested industry update could not be found.',
    path: `/industry-update/${id}`,
    noindex: true,
  });
}

const Page = async ({ params }) => {
  const { id } = await params;
  const update = await getIndustryUpdateById(id);

  if (!update) {
    notFound();
  }

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Industry Updates', path: '/industry-update' },
    { name: update.title, path: `/industry-update/${id}` },
  ]);

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: update.title,
    description: stripHtml(update.description || '').slice(0, 160),
    image: [update.image || toAbsoluteUrl(DEFAULT_OG_IMAGE)],
    datePublished: update.createdAt,
    dateModified: update.updatedAt || update.createdAt,
    mainEntityOfPage: toAbsoluteUrl(`/industry-update/${id}`),
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        '@type': 'ImageObject',
        url: OFFICIAL_LOGO_URL,
      },
    },
  };

  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />
      <IndustryUpdateDetails id={id} initialUpdate={update} />
    </div>
  );
};

export default Page;
