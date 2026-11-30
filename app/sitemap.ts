import type { MetadataRoute } from 'next';
import { SITE } from '@/lib/config';
import { getRepos } from '@/lib/github';
export const revalidate = 3600;
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { repos } = await getRepos();
  return [{ url: SITE.url, changeFrequency: 'weekly', priority: 1 },
    ...repos.map((r) => ({ url: `${SITE.url}/projects/${r.name}`, lastModified: r.pushed_at, priority: 0.6 }))];
}
