import CareerDetails from '@/page/career/CareersDetails/CareerDetails';
import React from 'react';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/Common/JsonLd';
import {
  SITE_NAME,
  SITE_URL,
  buildBreadcrumbSchema,
  buildMetadata,
} from '@/utils/seo';
import { findFallbackJobBySlug } from '@/utils/careersCatalog';

async function getJobBySlug(slug) {
  try {
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL ||
      'https://cfs-backend-4a33.onrender.com/api';
    const res = await fetch(`${apiBase}/jobs/slug/${encodeURIComponent(slug)}`, {
      next: { revalidate: 300 },
    });
    if (res.ok) {
      const data = await res.json();
      if (data?.success && data?.data) return data.data;
    }
  } catch {
    // Fall back to static configured career listings below
  }
  return findFallbackJobBySlug(slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (job) {
    return buildMetadata({
      title: `${job.title} (${job.location || 'Noida'})`,
      description: `Apply for ${job.title} at ${job.company || SITE_NAME} in ${job.location || 'Noida'} (${job.type || 'Full-time'}).`,
      path: `/careers/${slug}`,
    });
  }

  return buildMetadata({
    title: 'Job Position Not Found',
    description: 'The requested career position could not be located.',
    path: `/careers/${slug}`,
    noindex: true,
  });
}

const page = async ({ params }) => {
  const { slug } = await params;
  const job = await getJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Careers', path: '/careers' },
    { name: job.title, path: `/careers/${slug}` },
  ]);

  const jobPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.title,
    description:
      job.description ||
      `${job.title} opening at ${job.company || SITE_NAME} in ${job.location || 'Noida'}.`,
    datePosted: job.createdAt,
    employmentType: job.type?.toLowerCase().includes('intern')
      ? 'INTERN'
      : 'FULL_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      name: job.company || SITE_NAME,
      sameAs: SITE_URL,
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: job.location || 'Noida',
        addressRegion: 'Uttar Pradesh',
        addressCountry: 'IN',
      },
    },
  };

  return (
    <div>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={jobPostingSchema} />
      <CareerDetails slug={slug} initialJob={job} />
    </div>
  );
};

export default page;