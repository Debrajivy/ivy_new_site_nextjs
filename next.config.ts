import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256],
    minimumCacheTTL: 86400,
    remotePatterns: [
      { protocol: "https", hostname: "img.youtube.com" },
      { protocol: "https", hostname: "i.ytimg.com" },
      { protocol: "https", hostname: "image.pollinations.ai" },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true, 
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  // The default CSS chunking merged the HR, leaders and help-centre FAQ page
  // styles into one file that every page loaded as render-blocking CSS.
  // "strict" keeps each page's CSS to what that page imports.
  experimental: {
    cssChunking: "strict",
  },
  // Files in /public are not content-hashed, and Next.js serves them with
  // "max-age=0" by default, so Cloudflare never caches them. Give them a cache
  // lifetime. Browsers keep them for 1 day, Cloudflare for 30 days. If you
  // replace a file under these folders, purge it in Cloudflare.
  async headers() {
    const staticAssetCache = {
      key: "Cache-Control",
      value: "public, max-age=86400, s-maxage=2592000, stale-while-revalidate=86400",
    }
    return [
      { source: "/assets/:path*", headers: [staticAssetCache] },
      { source: "/images/:path*", headers: [staticAssetCache] },
      { source: "/lovable-uploads/:path*", headers: [staticAssetCache] },
      { source: "/videos/:path*", headers: [staticAssetCache] },
    ]
  },
  async redirects() {
    return [
      {
        source: "/iit-data-science-course",
        destination: "/courses/iit-data-science-course",
        permanent: true, // 308 redirect
      },
      // {
      //   source: "/iit-data-engineering-course",
      //   destination: "/courses/iit-data-engineering-course",
      //   permanent: true,
      // },
      {
        source: "/generative-ai-course",
        destination: "/courses/generative-ai-course",
        permanent: true,
      },
      {
        source: "/placement",
        destination: "/alumni",
        permanent: true,
      },
      
      {
        source: "/data-science-and-ml-course",
        destination: "/courses/data-science-and-ml-course",
        permanent: true,
      },
      {
        source: "/data-engineering-course",
        destination: "/courses/data-engineering-course",
        permanent: true,
      },
      {
        source: "/courses/iit-data-engineering-course",
        destination: "/courses/data-engineering-course",
        permanent: true,
      },
      {
        source: "/data-analytics-certification-course",
        destination: "/courses/data-analytics-course",
        permanent: true,
      },
      {
        source: "/data-analytics-and-generative-ai-course",
        destination: "/courses/data-analytics-and-generative-ai-course",
        permanent: true,
      },
      // {
      //   source: "/data-science-and-visualization-course",
      //   destination: "/courses/data-visualization-course",
      //   permanent: true,
      // }
      // {
      //   source: "/blog",
      //   destination: "https://blog.ivyproschool.com",
      //   permanent: true,
      // },
      // {
      //   source: "/blog/:slug*",
      //   destination: "https://blog.ivyproschool.com/:slug*",
      //   permanent: true,
      // },

      // SEO-013: removed orphan, demo and duplicate pages (301 to the closest live page)
      { source: "/jobs", destination: "/alumni", statusCode: 301 },
      { source: "/youtube", destination: "/bootcamp", statusCode: 301 },
      { source: "/categories", destination: "/courses", statusCode: 301 },
      { source: "/categories/:slug*", destination: "/courses", statusCode: 301 },
      { source: "/bootcamp/live-masterclass", destination: "/bootcamp", statusCode: 301 },
      { source: "/casestudies/department-salary-analysis", destination: "/casestudies/department-payroll", statusCode: 301 },
      { source: "/casestudies/departments-with-less-than-2-employees", destination: "/casestudies/skeleton-crew", statusCode: 301 },
      { source: "/casestudies/sales-and-aov-trends", destination: "/casestudies/performance-trends", statusCode: 301 },

      // SEO-002: old URLs still linked from WordPress blog posts (301 to the closest live page).
      // Every destination is a live page, not the source of another redirect, so each is a single hop.
      // Specific rules first; the /our-courses and /wp-content/uploads fallbacks must stay last.
      { source: "/landing", destination: "/courses", statusCode: 301 },
      { source: "/landing_2013", destination: "/courses", statusCode: 301 },
      { source: "/corporates", destination: "/enterprise", statusCode: 301 },
      { source: "/careercentre.html", destination: "/alumni", statusCode: 301 },
      { source: "/ivy-in-news.html", destination: "/about", statusCode: 301 },
      { source: "/actuarialscienceoverview.html", destination: "/courses", statusCode: 301 },
      { source: "/itsecurity.html", destination: "/courses", statusCode: 301 },
      { source: "/kpo.html", destination: "/courses", statusCode: 301 },
      { source: "/summer-analyitics", destination: "/courses", statusCode: 301 },
      { source: "/growwith", destination: "/courses", statusCode: 301 },
      { source: "/business-analytics-certification-training-course", destination: "/courses/data-analytics-course", statusCode: 301 },
      { source: "/business-analytics-course", destination: "/courses/data-analytics-course", statusCode: 301 },
      { source: "/courses/business-analytics-course", destination: "/courses/data-analytics-course", statusCode: 301 },
      { source: "/data-analytics-with-visualization-certification-course", destination: "/courses/data-analytics-course", statusCode: 301 },
      { source: "/data-science-data-visualization-certification-training-course", destination: "/courses/data-visualization-course", statusCode: 301 },
      { source: "/courses/data-science-course", destination: "/courses/data-science-and-ml-course", statusCode: 301 },
      { source: "/data-science-course-bangalore", destination: "/courses/data-science-course-bangalore", statusCode: 301 },
      { source: "/data-science-course-with-iit-guwahati", destination: "/courses/iit-data-science-course", statusCode: 301 },
      { source: "/cloud-data-engineering-course-with-iit-guwahati", destination: "/courses/data-engineering-course", statusCode: 301 },
      { source: "/genai-course-with-iit-guwahati", destination: "/courses/generative-ai-course", statusCode: 301 },
      { source: "/iit-generative-ai-course", destination: "/courses/generative-ai-course", statusCode: 301 },
      { source: "/courses/iit-generative-ai-course", destination: "/courses/generative-ai-course", statusCode: 301 },
      { source: "/data-science-ml-ai-no-upfront-fee", destination: "/courses/no-upfront-fees-data-science-and-ml-course", statusCode: 301 },
      { source: "/nasscom-certified-data-science-course", destination: "/courses/data-science-and-ml-course", statusCode: 301 },
      { source: "/diploma-in-data-science-ml-ai-big-data", destination: "/courses/data-science-and-ml-course", statusCode: 301 },
      { source: "/data-science-machine-learning-ai-certification-course-with-honeywell", destination: "/courses/data-science-and-ml-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/advanced-analytics", destination: "/courses/data-analytics-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/business-analytics-certification", destination: "/courses/data-analytics-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/data-science-analytics-certification-course", destination: "/courses/data-analytics-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/data-science-and-analytics-certification-course", destination: "/courses/data-analytics-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/data-science-advanced-tableau-certification-course", destination: "/courses/data-visualization-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/data-science-and-advanced-tableau-certification-course", destination: "/courses/data-visualization-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/data-visualization-and-reporting", destination: "/courses/data-visualization-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/big-data-hadoop-certification", destination: "/courses/data-engineering-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/data-science-and-big-data-analytics-certification-course", destination: "/courses/data-science-and-ml-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/data-science-machine-learning-certification", destination: "/courses/data-science-and-ml-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/data-science-machine-learning-artificial-intelligence-deep-learning-certification-course", destination: "/courses/data-science-and-ml-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/predictive-analytics-with-r-certification", destination: "/courses/data-science-and-ml-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/machine-learning-python-certification", destination: "/courses/ai-machine-learning-course", statusCode: 301 },
      { source: "/our-courses/big-data-and-analytics/machine-learning-with-python-certification", destination: "/courses/ai-machine-learning-course", statusCode: 301 },
      { source: "/youtube/video/:id", destination: "/bootcamp", statusCode: 301 },
      // The two PDFs below no longer exist on the blog either, so they get their own target above the uploads fallback.
      { source: "/wp-content/uploads/2015/10/Ivy_Official_Learning_Business_Partners_List.pdf", destination: "/about", statusCode: 301 },
      {
        source: "/wp-content/uploads/2019/02/Data_Science_with_Machine_Learning_and_AI_Pro_plus_Certification_Course_co_created_with_Honeywell.pdf",
        destination: "/courses/data-science-and-ml-course",
        statusCode: 301,
      },
      // Old links that were fixed at source, redirected too for any outside links.
      // /blog is served by the WordPress blog; this target returns 200 directly (trailing slash is its canonical form).
      { source: "/advanced-excel-cheat-sheet-series-2", destination: "/blog/advanced-excel-cheat-sheet-series-2/", statusCode: 301 },
      { source: "/category/data-analytics", destination: "/courses/data-analytics-course", statusCode: 301 },
      { source: "/ai-help-center/query-csv-parquet-duckdb-python", destination: "/aihelpcenter/sql-db/duckdb-vs-sqlite", statusCode: 301 },
      // Fallbacks: keep these last. /ai-help-center articles with no matching page go to the help center home.
      { source: "/ai-help-center/:path*", destination: "/aihelpcenter", statusCode: 301 },
      { source: "/our-courses/:path*", destination: "/courses", statusCode: 301 },
      { source: "/wp-content/uploads/:path*", destination: "/blog/wp-content/uploads/:path*", statusCode: 301 },
    ]
  },
}

export default nextConfig
