import type { MetadataRoute } from 'next'
import { siteUrl } from '@/data/portfolio'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: ['MJ12bot', 'AhrefsBot', 'SemrushBot'], disallow: '/' },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
