import type { MetadataRoute } from 'next';
import { chillies } from '@/data/chillies';
import { blogPosts } from '@/data/blogPosts';

const BASE_URL = 'https://ipmchillies.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes = [
    { url: `${BASE_URL}/`, priority: 1.0 },
    { url: `${BASE_URL}/products`, priority: 0.95 },
    { url: `${BASE_URL}/processing-plant`, priority: 0.85 },
    { url: `${BASE_URL}/certifications`, priority: 0.85 },
    { url: `${BASE_URL}/export-destinations`, priority: 0.85 },
    { url: `${BASE_URL}/blog`, priority: 0.8 },
    { url: `${BASE_URL}/privacy-policy`, priority: 0.4 },
    { url: `${BASE_URL}/terms-of-sale`, priority: 0.4 },
    { url: `${BASE_URL}/export-terms`, priority: 0.5 },
  ].map((route) => ({
    url: route.url,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: route.priority,
  }));

  const productRoutes = chillies.map((c) => ({
    url: `${BASE_URL}/products/${c.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.9,
  }));

  const blogRoutes = blogPosts.map((p) => ({
    url: `${BASE_URL}/blog/${p.slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...productRoutes, ...blogRoutes];
}
