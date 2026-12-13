import BlogDetails from '@/page/Blogs/BlogDetails/BlogDetails';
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

async function getBlogBySlug(slug) {
  try {
    const apiBase =
      process.env.NEXT_PUBLIC_API_URL ||
      'https://cfs-backend-4a33.onrender.com/api';
    const res = await fetch(`${apiBase}/blogs/${encodeURIComponent(slug)}`, {
      next: { revalidate: 300 },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.success && data?.data ? data.data : null;
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (blog) {
    const stripped = stripHtml(blog.content || '').trim();
    const cleanDesc =
      stripped.length > 155
        ? `${stripped.slice(0, 152)}...`
        : stripped || 'Read insights from Crossover Fintech Support Pvt. Ltd.';

    return buildMetadata({
      title: blog.title,
      description: cleanDesc,
      path: `/blog/${slug}`,
      image: blog.image || DEFAULT_OG_IMAGE,
      ogType: 'article',
    });
  }

  return buildMetadata({
    title: 'Article Not Found',
    description: 'The requested article could not be located.',
    path: `/blog/${slug}`,
    noindex: true,
  });
}

const page = async ({ params }) => {
  const { slug } = await params;
  const blogData = await getBlogBySlug(slug);

  if (!blogData) {
    notFound();
  }

  const stripped = stripHtml(blogData.content || '').trim();
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Blog', path: '/blog' },
    { name: blogData.title, path: `/blog/${slug}` },
  ]);

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blogData.title,
    description: stripped.slice(0, 160),
    image: [blogData.image || toAbsoluteUrl(DEFAULT_OG_IMAGE)],
    datePublished: blogData.createdAt,
    dateModified: blogData.updatedAt || blogData.createdAt,
    mainEntityOfPage: toAbsoluteUrl(`/blog/${slug}`),
    author: [
      {
        '@type': 'Person',
        name: blogData.author || 'Crossover Editorial Team',
        url: toAbsoluteUrl('/about-us'),
      },
    ],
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
      <JsonLd data={blogJsonLd} />
      <BlogDetails slug={slug} initialBlog={blogData} />
    </div>
  );
};

export default page;