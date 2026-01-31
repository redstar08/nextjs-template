/**
 * Site configuration for SEO and metadata
 */
export const siteConfig = {
  name: "Next Template",
  description: "基于 Next.js 16 的现代化模板，集成 TypeScript、Tailwind CSS、HeroUI 和国际化支持",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  ogImage: "/og-image.png",
  author: {
    name: "Your Name",
    url: "https://example.com",
  },
  links: {
    github: "https://github.com/yourusername/next-template",
  },
  keywords: ["Next.js", "React", "TypeScript", "Tailwind CSS", "HeroUI", "i18n", "SEO"],
};

export type SiteConfig = typeof siteConfig;
