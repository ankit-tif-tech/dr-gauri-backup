/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
      return [
         {
            source: '/api/google-news/newssitemap.xml',
            destination: '/api/seo/google-news/newssitemap.xml',
         },
         {
            source: '/api/sitemaps/global/web-stories.xml',
            destination: '/api/seo/sitemaps/global/web-stories.xml',
         },
         {
            source: '/api/sitemaps/global/videos.xml',
            destination: '/api/seo/sitemaps/global/videos.xml',
         },
         {
            source: '/api/sitemaps/global/all-news.xml',
            destination: '/api/seo/sitemaps/global/all-news.xml',
         },
         {
            source: '/api/sitemaps/global/post-image.xml',
            destination: '/api/seo/sitemaps/global/post-image.xml',
         },
         // RSS Category Feed via tif-seo
         {
            source: '/category/:id/feed',
            destination: '/api/seo/feeds/rss/category-feed.xml?id=:id',
         },
         // RSS Tag Feed via tif-seo
         {
            source: '/tag/:id/feed',
            destination: '/api/seo/feeds/rss/tag-feed.xml?id=:id',
         },
         // Section Feed via tif-seo
         {
            source: '/home/:location/feed',
            destination: '/api/seo/feeds/section-feed.xml?location=:location',
         },
         // Section Sitemap via tif-seo
         {
            source: '/home/:location/sitemap.xml',
            destination:
               '/api/seo/sitemaps/section-sitemap.xml?location=:location',
         },
         // Single Category News Sitemap via tif-seo
         {
            source: '/:slug/news/sitemap.xml',
            destination:
               '/api/seo/sitemaps/single-category-news.xml?slug=:slug',
         },
         // Category Sitemap via tif-seo
         {
            source: '/category-sitemap.xml',
            destination: '/api/seo/sitemaps/category-sitemap.xml',
         },

         // {
         //    source: '/category/:id/feed',
         //    destination: '/api/rss-feed/feed?id=:id',
         // },
         // {
         //    source: '/tag/:id/feed',
         //    destination: '/api/rss-feed/tag?id=:id',
         // },
         // {
         //    source: '/home/:location/feed',
         //    destination: '/api/section-feed?location=:location',
         // },
         // {
         //    source: '/home/:location/sitemap.xml',
         //    destination: '/api/section-sitemap?location=:location',
         // },
         // {
         //    source: '/:slug/news/sitemap.xml',
         //    destination: '/api/sitemaps/single-category-news?slug=:slug',
         // },
         // {
         //    source: '/category-sitemap.xml',
         //    destination: '/api/category-sitemap',
         // },
      ]
   },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.dummyjson.com',
      },
      {
        protocol: 'https',
        hostname: 'www.youtube.com',
      },
      {
        protocol: 'https',
        hostname: 'timesxphindi.indiatimes.com',
      },
      {
        protocol: 'https',
        hostname: 'static.toiimg.com',
      },
      { protocol: 'https', hostname: 'static.toiimg.com' },
      { protocol: 'https', hostname: 'static.langimg.com' },
      { protocol: 'https', hostname: 'femina.wwmindia.com' },
      { protocol: 'https', hostname: 'images.yourstory.com' },
      { protocol: 'https', hostname: 'english.cdn.zeenews.com' },
      { protocol: 'https', hostname: 'etimg.etb2bimg.com' },
      { protocol: 'https', hostname: 'www.janchghar.com' },
      { protocol: 'https', hostname: 'static.businessworld.in' },
      { protocol: 'https', hostname: 'www.healthcareradius.in' },
      { protocol: 'https', hostname: 'news.med.miami.edu' },
      { protocol: 'https', hostname: 'www.cureindia.com' },
      { protocol: 'https', hostname: 'www.wef.org.in' },
      { protocol: 'https', hostname: 'selectivf.com' },
      { protocol: 'https', hostname: 'bsmedia.business-standard.com' },
      { protocol: 'https', hostname: 'www.indianpharmapost.com' },
      { protocol: 'https', hostname: 'cdn.siasat.com' },
      { protocol: 'https', hostname: 'images.onlymyhealth.com' },
      { protocol: 'https', hostname: 'womenlisted.com' },
      { protocol: 'https', hostname: 'www.vinsfertility.com' },
    ],
  },
};

export default nextConfig;
